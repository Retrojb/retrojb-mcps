import { highlightSegments, type IComboBoxMatch } from "@retrojb/ui-core";
import { type ReactElement, type ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import type { IUseComboBoxResult } from "../../../hooks/useComboBox";

/** What a custom option renderer is told about its row. */
interface INativeComboBoxOptionState {
  /** Always false: there is no keyboard cursor on a touch screen. */
  readonly isActive: boolean;
  readonly isSelected: boolean;
  readonly isDisabled: boolean;
}

interface IListboxSlots {
  readonly listbox: (options?: { class?: string | undefined }) => string;
  readonly option: (options?: { class?: string | undefined }) => string;
  readonly mark: () => string;
  readonly note: () => string;
}

interface IListboxProps<TOption> {
  readonly combo: IUseComboBoxResult<TOption>;
  readonly slots: IListboxSlots;
  readonly label: ReactNode;
  readonly emptyMessage?: ReactNode;
  readonly listboxClassName?: string | undefined;
  readonly renderOption?:
    | ((
        match: IComboBoxMatch<TOption>,
        state: INativeComboBoxOptionState,
      ) => ReactNode)
    | undefined;
}

/**
 * The list under a combobox or search box. It sits in the page flow rather
 * than floating over it, because a touch outside a parent's bounds is not
 * delivered on Android, and a floating list would sit outside its anchor.
 */
const Listbox = <TOption,>({
  combo,
  slots,
  label,
  emptyMessage,
  listboxClassName,
  renderOption,
}: IListboxProps<TOption>): ReactElement | null => {
  const {
    isOpen,
    matches,
    isLoading,
    error,
    truncated,
    labels,
    isOptionSelected,
    isOptionDisabled,
    selectIndex,
    holdOpen,
  } = combo;
  if (!isOpen) return null;

  const note = (text: ReactNode): ReactElement => (
    <View className={slots.note()}>
      {typeof text === "string" ? (
        <Text className="text-body-sm text-foreground-muted">{text}</Text>
      ) : (
        text
      )}
    </View>
  );

  return (
    <View
      accessibilityRole="list"
      {...(typeof label === "string" ? { accessibilityLabel: label } : {})}
      accessibilityState={{ busy: isLoading }}
      className={slots.listbox({
        class: ["relative top-0", listboxClassName].filter(Boolean).join(" "),
      })}
    >
      <ScrollView nestedScrollEnabled keyboardShouldPersistTaps="handled">
        {error !== null
          ? note(labels.error)
          : isLoading && matches.length === 0
            ? note(labels.loading)
            : matches.length === 0
              ? note(emptyMessage ?? labels.noResults)
              : matches.map((match, index) => {
                  const selected = isOptionSelected(index);
                  const disabled = isOptionDisabled(index);
                  const segments = highlightSegments(match.label, match.ranges);
                  return (
                    <Pressable
                      key={match.label}
                      accessibilityRole="menuitem"
                      accessibilityLabel={
                        selected
                          ? `${match.label}, ${labels.selected}`
                          : match.label
                      }
                      accessibilityState={{ selected, disabled }}
                      disabled={disabled}
                      onPressIn={holdOpen}
                      onPress={() => selectIndex(index)}
                      className={slots.option({
                        class: [
                          selected && "border-accent",
                          disabled && "opacity-60",
                        ]
                          .filter(Boolean)
                          .join(" "),
                      })}
                    >
                      {renderOption === undefined ? (
                        <Text className="text-body-sm text-foreground">
                          {segments.map((segment, i) =>
                            segment.match ? (
                              <Text
                                key={`${String(i)}-m`}
                                className={slots.mark()}
                              >
                                {segment.text}
                              </Text>
                            ) : (
                              segment.text
                            ),
                          )}
                        </Text>
                      ) : (
                        renderOption(match, {
                          isActive: false,
                          isSelected: selected,
                          isDisabled: disabled,
                        })
                      )}
                    </Pressable>
                  );
                })}
        {truncated ? note(labels.truncated(matches.length)) : null}
      </ScrollView>
    </View>
  );
};

export { Listbox };
export type { INativeComboBoxOptionState, IListboxSlots };
