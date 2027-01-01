import {
  AvatarEditor,
  Avatar,
  Checkbox,
  CheckboxGroup,
  ComboBox,
  Field,
  FileUpload,
  Input,
  NumberInput,
  RadioGroup,
  Rating,
  SearchBox,
  SegmentedControl,
  Slider,
  Toggle,
} from "@retrojb/ui-native";
import { useState, type ReactElement } from "react";
import { Text, View } from "react-native";

/**
 * `EXPO_PUBLIC_FORMS_PART` picks what shows, since the simulator cannot be
 * scrolled or tapped from a script: `a` the text fields, `b` the choice
 * controls, `c` the combobox with its list open, `d` the search box with
 * suggestions open, `f` the number input, rating and slider, `e` the avatar editor and file upload (the system pickers
 * cannot be driven from a script, so this shows their resting states).
 */
const PART = process.env.EXPO_PUBLIC_FORMS_PART ?? "a";

const FRUIT = [
  "Apple",
  "Apricot",
  "Banana",
  "Blueberry",
  "Cherry",
  "Grape",
  "Mango",
  "Orange",
];

export const FormsLab = (): ReactElement => {
  const [count, setCount] = useState(0);
  return (
    <View className="gap-4">
      {PART === "a" && (
        <>
          <Input
            label="Name"
            placeholder="Ada Lovelace"
            description="As on your passport."
          />
          <Input
            label="Email"
            size="sm"
            defaultValue="ada@"
            error="Enter a full address."
          />
          <Input label="Large" size="lg" placeholder="Large" />
          <Input
            label="Bio"
            textArea
            rows={3}
            maxLength={80}
            defaultValue="Wrote the first program."
          />
          <Input label="Disabled" editable={false} defaultValue="Read only" />
          <Field label="Custom control" description="Field is only the layout.">
            <View className="h-(--control-height-md) justify-center rounded-control border border-border-strong px-(--space-3)">
              <Text className="text-body-sm text-foreground">
                Any control here
              </Text>
            </View>
          </Field>
        </>
      )}
      {PART === "b" && (
        <>
          <Checkbox
            label="Accept the terms"
            description="Required to continue."
          />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Mixed" indeterminate />
          <Checkbox label="Invalid" error="You must accept." />
          <CheckboxGroup
            label="Toppings"
            defaultValue={["cheese"]}
            options={[
              { value: "cheese", label: "Cheese" },
              { value: "olives", label: "Olives" },
              { value: "pineapple", label: "Pineapple", disabled: true },
            ]}
          />
          <RadioGroup
            label="Plan"
            defaultValue="pro"
            options={[
              { value: "free", label: "Free" },
              { value: "pro", label: "Pro", description: "Billed monthly." },
            ]}
          />
          <Toggle
            label="Notifications"
            defaultChecked
            description="Sent by email."
          />
          <Toggle label="Small, label at end" size="sm" labelPosition="end" />
          <SegmentedControl
            label="View"
            defaultValue="week"
            options={[
              { value: "day", label: "Day" },
              { value: "week", label: "Week" },
              { value: "month", label: "Month" },
            ]}
          />
        </>
      )}
      {PART === "c" && (
        <ComboBox
          label="Fruit"
          options={FRUIT}
          defaultInputValue="a"
          defaultOpen
          placeholder="Pick a fruit"
          description="Filtered as you type."
          onValueChange={() => setCount((n) => n + 1)}
        />
      )}
      {PART === "d" && (
        <SearchBox
          label="Search"
          options={FRUIT}
          defaultInputValue="an"
          defaultOpen
          placeholder="Search fruit"
          submitLabel="Search"
        />
      )}
      {PART === "e" && (
        <>
          <View className="flex-row items-center gap-3">
            <Avatar name="Ada Lovelace" size="sm" />
            <Avatar name="Ada Lovelace" size="md" shape="square" />
            <Avatar name="" size="lg" />
          </View>
          <AvatarEditor name="Ada Lovelace" />
          <FileUpload
            label="Attachments"
            description="PDF or image, up to 5 MB."
            multiple
            accept="application/pdf,image/*"
            maxSize={5 * 1024 * 1024}
            defaultFiles={[
              {
                uri: "file:///a.pdf",
                name: "report.pdf",
                type: "application/pdf",
                size: 482133,
              },
              {
                uri: "file:///b.png",
                name: "chart.png",
                type: "image/png",
                size: 91234,
              },
            ]}
            fileStatus={(file) =>
              file.name === "report.pdf"
                ? { progress: 40 }
                : { error: "Upload failed." }
            }
          />
          <FileUpload label="Photo" variant="button" source="photos" />
        </>
      )}
      {PART === "f" && (
        <>
          <NumberInput
            label="Quantity"
            defaultValue={2}
            min={0}
            max={10}
            description="Between 0 and 10."
          />
          <NumberInput
            label="Inline"
            layout="inline"
            size="sm"
            defaultValue={5}
            step={0.5}
          />
          <Rating
            label="Your rating"
            defaultValue={3}
            description="Press a star."
          />
          <Rating
            label="Helpful?"
            variant="thumbs"
            defaultValue="up"
            size="sm"
          />
          <Rating
            label="Required"
            defaultValue={null}
            error="Choose a rating."
          />
          <Slider
            label="Volume"
            defaultValue={40}
            description="Drag the thumb."
          />
          <Slider
            label="Price"
            range
            defaultValue={[20, 70]}
            formatValue={(v) => `$${String(v)}`}
          />
          <Slider label="Disabled" disabled defaultValue={60} />
        </>
      )}
      {count > 0 ? <Text>{String(count)}</Text> : null}
    </View>
  );
};
