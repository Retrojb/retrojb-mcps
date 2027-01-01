import {
  comboBoxFilter,
  type ComboBoxFilter,
  type IComboBoxMatch,
} from "@retrojb/ui-core";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { TextInputProps } from "react-native";

import { useControlled } from "./useControlled";

/*
 * The native counterpart of `useComboBox` in `@retrojb/ui`. The web hook is the
 * ARIA contract, the keyboard contract and a set of races, in 1,200 lines that
 * read the DOM (`scrollIntoView`, selection ranges, `relatedTarget`, hidden
 * inputs, composition events). This one keeps the state and the races, which are
 * the same: the filter, remote search with a debounce and an abort, the
 * out-of-order guard, the result cap, the committed value against the typed
 * text, the blur behaviours and the debounced status message.
 *
 * What it leaves out, because a touch screen has nothing to attach it to:
 * arrow, Page and Escape keys and `aria-activedescendant` (so no active index),
 * `autocomplete="both"` (inline completion needs a selection range), the hidden
 * input for form submission, and `autoActivateFirst` on the keyboard (it is
 * honoured on submit). The two hooks are independent, as decision 4 says, so a
 * change to one is a change to look at in the other.
 */

type ComboBoxBlurBehaviour = "revert" | "clear" | "keep";

/** Announcement strings, separated out so they can be translated. */
interface IComboBoxLabels {
  readonly results: (count: number) => string;
  readonly noResults: string;
  readonly loading: string;
  readonly error: string;
  readonly truncated: (shown: number) => string;
  readonly clear: string;
  readonly toggle: string;
  readonly selected: string;
}

const DEFAULT_LABELS: IComboBoxLabels = {
  results: (count) =>
    `${String(count)} result${count === 1 ? "" : "s"} available`,
  noResults: "No results",
  loading: "Searching",
  error: "Search failed",
  truncated: (shown) =>
    `Showing the first ${String(shown)} results. Keep typing to narrow them down.`,
  clear: "Clear",
  toggle: "Show options",
  selected: "Current selection",
};

const DEFAULT_MAX_RESULTS = 100;
const STATUS_DEBOUNCE_MS = 500;
const DEFAULT_SEARCH_DEBOUNCE_MS = 200;
/**
 * How long a blur waits before it closes the list. Pressing an option blurs the
 * input first, and a list that closes on blur would unmount the option before
 * its press finished. A press inside the list cancels the wait.
 */
const BLUR_GRACE_MS = 150;

/** Options of the native `useComboBox`. */
interface IUseComboBoxOptions<TOption> {
  /** The options to filter. Unused when `onSearch` is given. */
  readonly options?: readonly TOption[] | undefined;
  /** Defaults to a `label` property, then `String()`. */
  readonly getOptionLabel?: ((option: TOption) => string) | undefined;
  /** Defaults to a `value` property, then the label. */
  readonly getOptionValue?: ((option: TOption) => string) | undefined;
  /** Disabled options cannot be committed. */
  readonly getOptionDisabled?: ((option: TOption) => boolean) | undefined;
  /** The committed selection, as an option value. `null` is nothing chosen. */
  readonly value?: string | null | undefined;
  readonly defaultValue?: string | null | undefined;
  readonly onValueChange?:
    ((value: string | null, option: TOption | null) => void) | undefined;
  /** The text in the field. Separate state from `value`. */
  readonly inputValue?: string | undefined;
  readonly defaultInputValue?: string | undefined;
  readonly onInputValueChange?: ((value: string) => void) | undefined;
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
  /** Replaceable matcher. Defaults to `comboBoxFilter`. */
  readonly filter?: ComboBoxFilter<TOption> | undefined;
  /** Remote search, with the debounce, the abort and the out-of-order guard. */
  readonly onSearch?:
    | ((query: string, signal: AbortSignal) => Promise<readonly TOption[]>)
    | undefined;
  readonly debounceMs?: number | undefined;
  readonly maxResults?: number | undefined;
  /** What happens to an uncommitted query when the field loses focus. */
  readonly blurBehaviour?: ComboBoxBlurBehaviour | undefined;
  /** Commit the top result when the keyboard's submit key is pressed. */
  readonly autoActivateFirst?: boolean | undefined;
  readonly openOnFocus?: boolean | undefined;
  readonly disabled?: boolean | undefined;
  /** Submit key with nothing to commit. `SearchBox` runs the search here. */
  readonly onSubmitQuery?: ((query: string) => void) | undefined;
  /** External loading flag, merged with the internal one from `onSearch`. */
  readonly loading?: boolean | undefined;
  readonly labels?: Partial<IComboBoxLabels> | undefined;
}

interface IUseComboBoxResult<TOption> {
  readonly isOpen: boolean;
  readonly matches: readonly IComboBoxMatch<TOption>[];
  readonly selectedOption: TOption | null;
  readonly selectedValue: string | null;
  readonly inputValue: string;
  /** True when `maxResults` cut the list short. */
  readonly truncated: boolean;
  readonly isLoading: boolean;
  readonly error: Error | null;
  /** Debounced text for an announcement. Empty when there is nothing to say. */
  readonly statusMessage: string;
  readonly labels: IComboBoxLabels;
  readonly isOptionSelected: (index: number) => boolean;
  readonly isOptionDisabled: (index: number) => boolean;
  readonly open: () => void;
  readonly close: () => void;
  readonly clear: () => void;
  readonly selectIndex: (index: number) => void;
  /** Call from an option's `onPressIn`, so a blur does not close the list. */
  readonly holdOpen: () => void;
  readonly getInputProps: () => Pick<
    TextInputProps,
    | "value"
    | "editable"
    | "onChangeText"
    | "autoCorrect"
    | "autoCapitalize"
    | "returnKeyType"
    | "accessibilityState"
  > & {
    readonly onFocus: () => void;
    readonly onBlur: () => void;
    readonly onSubmitEditing: () => void;
  };
}

const readLabel = <TOption>(option: TOption): string => {
  if (typeof option === "string") return option;
  if (
    typeof option === "object" &&
    option !== null &&
    "label" in option &&
    typeof option.label === "string"
  ) {
    return option.label;
  }
  return String(option);
};

const readValue = <TOption>(option: TOption): string => {
  if (
    typeof option === "object" &&
    option !== null &&
    "value" in option &&
    typeof option.value === "string"
  ) {
    return option.value;
  }
  return readLabel(option);
};

/**
 * The state of a combobox or a search box: what is typed, what is committed,
 * what matches, and whether the list is open. See the note at the top of this
 * file for how it differs from the web hook.
 *
 * @public
 */
const useComboBox = <TOption>(
  options: IUseComboBoxOptions<TOption>,
): IUseComboBoxResult<TOption> => {
  const {
    options: items,
    getOptionLabel = readLabel,
    getOptionValue = readValue,
    getOptionDisabled,
    value,
    defaultValue = null,
    onValueChange,
    inputValue,
    defaultInputValue = "",
    onInputValueChange,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    filter = comboBoxFilter,
    onSearch,
    debounceMs = DEFAULT_SEARCH_DEBOUNCE_MS,
    maxResults = DEFAULT_MAX_RESULTS,
    blurBehaviour = "revert",
    autoActivateFirst = false,
    openOnFocus = false,
    disabled = false,
    onSubmitQuery,
    loading = false,
    labels: labelOverrides,
  } = options;

  const labels = useMemo<IComboBoxLabels>(
    () => ({ ...DEFAULT_LABELS, ...labelOverrides }),
    [labelOverrides],
  );

  const [remoteItems, setRemoteItems] = useState<readonly TOption[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const requestIdRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blurRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onSearchRef = useRef(onSearch);
  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  // Each search aborts the one before it, and a response is dropped when a
  // newer request has started, so a slow answer cannot overwrite a fresh one.
  const runSearch = useCallback((text: string): void => {
    const search = onSearchRef.current;
    if (search === undefined) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    requestIdRef.current += 1;
    const requestId = requestIdRef.current;
    setIsSearching(true);
    void search(text, controller.signal)
      .then((result) => {
        if (requestId !== requestIdRef.current) return;
        setRemoteItems(result);
        setError(null);
        setIsSearching(false);
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted || requestId !== requestIdRef.current) {
          return;
        }
        setError(cause instanceof Error ? cause : new Error(String(cause)));
        setIsSearching(false);
      });
  }, []);

  const scheduleSearch = useCallback(
    (text: string): void => {
      if (onSearchRef.current === undefined) return;
      if (debounceRef.current !== null) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        debounceRef.current = null;
        runSearch(text);
      }, debounceMs);
    },
    [debounceMs, runSearch],
  );

  useEffect(
    () => () => {
      if (debounceRef.current !== null) clearTimeout(debounceRef.current);
      if (blurRef.current !== null) clearTimeout(blurRef.current);
      abortRef.current?.abort();
    },
    [],
  );

  const resolvedItems = useMemo<readonly TOption[]>(
    () => (onSearch === undefined ? (items ?? []) : remoteItems),
    [onSearch, items, remoteItems],
  );

  const resolveOption = useCallback(
    (optionValue: string | null): TOption | null =>
      optionValue === null
        ? null
        : (resolvedItems.find((item) => getOptionValue(item) === optionValue) ??
          null),
    [resolvedItems, getOptionValue],
  );

  const [selectedValue, setSelectedValue] = useControlled<string | null>(
    value,
    defaultValue,
    (next) => onValueChange?.(next, resolveOption(next)),
  );
  const [query, setQuery] = useControlled<string>(
    inputValue,
    defaultInputValue,
    onInputValueChange,
  );
  const [isOpen, setIsOpen] = useControlled<boolean>(
    openProp,
    defaultOpen,
    onOpenChange,
  );

  const allMatches = useMemo(
    () =>
      onSearch === undefined
        ? filter(resolvedItems, query, getOptionLabel)
        : resolvedItems.map((option) => ({
            option,
            label: getOptionLabel(option),
            score: 0,
            ranges: [],
          })),
    [onSearch, filter, resolvedItems, query, getOptionLabel],
  );
  const matches = useMemo(
    () =>
      allMatches.length > maxResults
        ? allMatches.slice(0, maxResults)
        : allMatches,
    [allMatches, maxResults],
  );
  const truncated = allMatches.length > matches.length;
  const isLoading = loading || isSearching;
  const selectedOption = useMemo(
    () => resolveOption(selectedValue),
    [resolveOption, selectedValue],
  );

  const isOptionDisabled = useCallback(
    (index: number): boolean => {
      const match = matches[index];
      return match === undefined
        ? true
        : (getOptionDisabled?.(match.option) ?? false);
    },
    [matches, getOptionDisabled],
  );
  const isOptionSelected = useCallback(
    (index: number): boolean => {
      const match = matches[index];
      return (
        match !== undefined &&
        selectedValue !== null &&
        getOptionValue(match.option) === selectedValue
      );
    },
    [matches, selectedValue, getOptionValue],
  );

  const holdOpen = useCallback((): void => {
    if (blurRef.current !== null) {
      clearTimeout(blurRef.current);
      blurRef.current = null;
    }
  }, []);

  const open = useCallback((): void => {
    if (!disabled) setIsOpen(true);
  }, [disabled, setIsOpen]);
  const close = useCallback((): void => {
    setIsOpen(false);
  }, [setIsOpen]);

  const selectIndex = useCallback(
    (index: number): void => {
      const match = matches[index];
      if (match === undefined || isOptionDisabled(index)) return;
      holdOpen();
      setSelectedValue(getOptionValue(match.option));
      setQuery(match.label);
      close();
    },
    [
      matches,
      isOptionDisabled,
      holdOpen,
      setSelectedValue,
      getOptionValue,
      setQuery,
      close,
    ],
  );

  const clear = useCallback((): void => {
    holdOpen();
    setSelectedValue(null);
    setQuery("");
  }, [holdOpen, setSelectedValue, setQuery]);

  // One announcement for the query the user stopped on, not one per keystroke.
  const statusKey = [
    String(isLoading),
    String(error !== null),
    String(matches.length),
    String(truncated),
  ].join("|");
  const [announced, setAnnounced] = useState({ key: "", text: "" });
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      let text: string;
      if (isLoading) text = labels.loading;
      else if (error !== null) text = labels.error;
      else if (matches.length === 0) text = labels.noResults;
      else if (truncated) {
        text = `${labels.results(matches.length)}. ${labels.truncated(matches.length)}`;
      } else text = labels.results(matches.length);
      setAnnounced({ key: statusKey, text });
    }, STATUS_DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
    };
  }, [isOpen, statusKey, isLoading, error, matches.length, truncated, labels]);
  const statusMessage =
    isOpen && announced.key === statusKey ? announced.text : "";

  const handleBlur = useCallback((): void => {
    holdOpen();
    blurRef.current = setTimeout(() => {
      blurRef.current = null;
      close();
      if (blurBehaviour === "keep") return;
      if (blurBehaviour === "clear") {
        if (selectedOption === null) setQuery("");
        return;
      }
      const committed =
        selectedOption === null ? "" : getOptionLabel(selectedOption);
      if (query !== committed) setQuery(committed);
    }, BLUR_GRACE_MS);
  }, [
    holdOpen,
    close,
    blurBehaviour,
    selectedOption,
    getOptionLabel,
    query,
    setQuery,
  ]);

  const getInputProps = useCallback(
    () => ({
      value: query,
      editable: !disabled,
      autoCorrect: false,
      autoCapitalize: "none" as const,
      returnKeyType:
        onSubmitQuery === undefined ? ("done" as const) : ("search" as const),
      accessibilityState: { disabled, expanded: isOpen },
      onChangeText: (next: string): void => {
        setQuery(next);
        open();
        scheduleSearch(next);
      },
      onFocus: (): void => {
        holdOpen();
        if (openOnFocus) open();
      },
      onBlur: handleBlur,
      onSubmitEditing: (): void => {
        if (autoActivateFirst && isOpen && matches.length > 0) {
          const first = matches.findIndex((_, i) => !isOptionDisabled(i));
          if (first >= 0) {
            selectIndex(first);
            return;
          }
        }
        if (onSubmitQuery !== undefined) {
          close();
          onSubmitQuery(query);
        }
      },
    }),
    [
      query,
      disabled,
      isOpen,
      onSubmitQuery,
      setQuery,
      open,
      close,
      scheduleSearch,
      holdOpen,
      openOnFocus,
      handleBlur,
      autoActivateFirst,
      matches,
      isOptionDisabled,
      selectIndex,
    ],
  );

  return {
    isOpen,
    matches,
    selectedOption,
    selectedValue,
    inputValue: query,
    truncated,
    isLoading,
    error,
    statusMessage,
    labels,
    isOptionSelected,
    isOptionDisabled,
    open,
    close,
    clear,
    selectIndex,
    holdOpen,
    getInputProps,
  };
};

export {
  useComboBox,
  DEFAULT_LABELS,
  DEFAULT_MAX_RESULTS,
  type ComboBoxBlurBehaviour,
  type IComboBoxLabels,
  type IUseComboBoxOptions,
  type IUseComboBoxResult,
};
