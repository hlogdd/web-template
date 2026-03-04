import { Loader } from "lucide-react";

interface CustomLoadingOverlayProps {
  loadingMessage?: string;
}

export const AGLoadingOverlay: React.FC<CustomLoadingOverlayProps> = (props) => {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      {/* Spinner quay */}
      <Loader
        size={32}
        className="animate-spin text-primary"
      />

      {/* Optional message */}
      {props.loadingMessage && (
        <div style={{ marginTop: 8 }}>
          {props.loadingMessage}
        </div>
      )}
    </div>
  );
};
