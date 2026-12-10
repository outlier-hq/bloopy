import { useState } from "react";

import { IconButton } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

const sizes = ["text-sm", "text-base", "text-lg", "text-xl", "text-2xl"];

export const Demo = () => {
  const [size, setSize] = useState(1);

  return (
    <div className="flex items-center gap-6">
      <ButtonGroup orientation="vertical" aria-label="Text size">
        <IconButton
          variant="secondary"
          aria-label="Larger text"
          disabled={size === sizes.length - 1}
          onClick={() => {
            setSize(size + 1);
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </IconButton>
        <IconButton
          variant="secondary"
          aria-label="Smaller text"
          disabled={size === 0}
          onClick={() => {
            setSize(size - 1);
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
          </svg>
        </IconButton>
      </ButtonGroup>
      <p className={`max-w-48 font-semibold ${sizes[size] ?? "text-base"}`}>
        Hola, ¿cómo estás?
      </p>
    </div>
  );
};
