import {
  Banner,
  BrowserAlert,
  Button,
  InlineAlert,
  ProgressBar,
  Skeleton,
  SkeletonGroup,
  ToastAlert,
  ToastRegion,
} from "@retrojb/ui-native";
import { useState, type ReactElement } from "react";
import { View } from "react-native";

const TONES = ["info", "success", "caution", "danger"] as const;

/**
 * Every native alert once: the four tones of an inline alert, a banner, a
 * progress bar both ways, skeletons, a toast region, and the system alert. The
 * system alert and the announcements cannot be checked from a screenshot.
 */
/**
 * `EXPO_PUBLIC_ALERTS_PART=rest` skips the four inline alerts, so a screenshot
 * reaches the banner, progress bars, skeletons and toast, which are below the
 * fold.
 */
const REST_ONLY = process.env.EXPO_PUBLIC_ALERTS_PART === "rest";

export const AlertsLab = (): ReactElement => {
  const [dialog, setDialog] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <View className="gap-4">
      {REST_ONLY ? null : (
        <View className="gap-2">
          {TONES.map((tone) => (
            <InlineAlert key={tone} tone={tone} onDismiss={() => undefined}>
              {`A ${tone} message that wraps onto a second line on a narrow phone.`}
            </InlineAlert>
          ))}
          <InlineAlert size="sm" live="polite">
            Small and polite
          </InlineAlert>
        </View>
      )}

      <Banner title="Scheduled maintenance" tone="caution" defaultExpanded>
        The service is read-only from 02:00 to 02:30 UTC.
      </Banner>

      <View className="gap-3">
        <ProgressBar label="Uploading report.pdf" value={40} showValue />
        <ProgressBar
          label="Importing"
          value={3}
          max={10}
          tone="success"
          size="lg"
          valueText="3 of 10 files"
          showValue
        />
        <ProgressBar label="Connecting" size="sm" />
      </View>

      <SkeletonGroup
        loading={loading}
        placeholder={
          <View className="flex-row items-center gap-3">
            <Skeleton shape="circle" size="md" />
            <View className="flex-1">
              <Skeleton shape="text" lines={3} />
            </View>
          </View>
        }
      >
        <InlineAlert tone="success">Loaded</InlineAlert>
      </SkeletonGroup>

      <View className="flex-row gap-2">
        <Button
          size="sm"
          intent="secondary"
          onPress={() => setLoading((v) => !v)}
        >
          Toggle loading
        </Button>
        <Button size="sm" intent="secondary" onPress={() => setDialog(true)}>
          Open alert
        </Button>
      </View>

      <BrowserAlert
        open={dialog}
        onOpenChange={setDialog}
        title="Delete the report?"
        tone="danger"
        confirmLabel="Delete"
        cancelLabel="Keep"
      >
        This cannot be undone.
      </BrowserAlert>

      <View className="h-40 overflow-hidden rounded-control border border-border-strong bg-surface-sunken">
        <ToastRegion label="Notifications" placement="bottom-end">
          <ToastAlert tone="success" onDismiss={() => undefined}>
            Saved
          </ToastAlert>
        </ToastRegion>
      </View>
    </View>
  );
};
