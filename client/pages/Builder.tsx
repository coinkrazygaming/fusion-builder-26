import { useState } from "react";

interface CanvasElement {
  id: string;
  type: "text" | "button" | "input" | "container" | "image" | "card";
  label: string;
  properties: {
    text?: string;
    placeholder?: string;
    color?: string;
    fontSize?: string;
    backgroundColor?: string;
    padding?: string;
    borderRadius?: string;
    width?: string;
    height?: string;
  };
  children?: string[];
}

const COMPONENTS = [
  { id: "text", name: "Text", icon: "T" },
  { id: "button", name: "Button", icon: "B" },
  { id: "input", name: "Input", icon: "I" },
  { id: "image", name: "Image", icon: "🖼️" },
  { id: "container", name: "Container", icon: "□" },
  { id: "card", name: "Card", icon: "📦" },
];

export default function Builder() {
  const [canvas, setCanvas] = useState<CanvasElement[]>([
    {
      id: "1",
      type: "container",
      label: "Main Container",
      properties: { padding: "2rem", backgroundColor: "#f9fafb" },
    },
  ]);
  const [selectedId, setSelectedId] = useState<string | null>("1");
  const [copilotMessages, setCopilotMessages] = useState<
    { role: string; text: string }[]
  >([
    {
      role: "assistant",
      text: "Hello! I'm your AI Copilot. I can help you build this app. Ask me to add components, change colors, or anything else!",
    },
  ]);
  const [copilotInput, setCopilotInput] = useState("");
  const [breakpoint, setBreakpoint] = useState<"mobile" | "tablet" | "desktop">(
    "desktop",
  );

  const selectedElement = canvas.find((el) => el.id === selectedId);

  const addElement = (componentType: string) => {
    const newId = Date.now().toString();
    const defaultLabels: Record<string, string> = {
      text: "Sample Text",
      button: "Click me",
      input: "Enter text",
      image: "Image placeholder",
      container: "Container",
      card: "Card",
    };

    const newElement: CanvasElement = {
      id: newId,
      type: componentType as CanvasElement["type"],
      label: defaultLabels[componentType] || componentType,
      properties: {
        text: componentType === "text" ? "Sample Text" : undefined,
        placeholder: componentType === "input" ? "Enter text..." : undefined,
        color: "#333",
        fontSize: "1rem",
        backgroundColor: componentType === "button" ? "#7c3aed" : undefined,
        padding: "1rem",
        borderRadius: "0.375rem",
      },
    };

    setCanvas([...canvas, newElement]);
    setSelectedId(newId);
  };

  const deleteElement = (id: string) => {
    if (canvas.length === 1) {
      alert("Cannot delete the last element");
      return;
    }
    setCanvas(canvas.filter((el) => el.id !== id));
    if (selectedId === id) {
      setSelectedId(canvas[0].id);
    }
  };

  const updateElement = (id: string, updates: Partial<CanvasElement>) => {
    setCanvas(canvas.map((el) => (el.id === id ? { ...el, ...updates } : el)));
  };

  const sendCopilotMessage = () => {
    if (!copilotInput.trim()) return;

    const userMessage = copilotInput;
    setCopilotMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    // Simple AI responses based on keywords
    let aiResponse = "I'll help with that! This feature is being developed.";

    if (userMessage.toLowerCase().includes("add button")) {
      aiResponse = "I've added a button to your canvas!";
      setTimeout(() => addElement("button"), 500);
    } else if (userMessage.toLowerCase().includes("add text")) {
      aiResponse = "I've added a text element to your canvas!";
      setTimeout(() => addElement("text"), 500);
    } else if (userMessage.toLowerCase().includes("add input")) {
      aiResponse = "I've added an input field to your canvas!";
      setTimeout(() => addElement("input"), 500);
    } else if (userMessage.toLowerCase().includes("dark mode")) {
      aiResponse = "I'll add dark mode styling to your app!";
      if (selectedElement) {
        updateElement(selectedId!, {
          properties: {
            ...selectedElement.properties,
            backgroundColor: "#1f2937",
          },
        });
      }
    } else if (userMessage.toLowerCase().includes("delete")) {
      aiResponse = "I'll remove the selected element.";
      if (selectedId && selectedId !== "1") {
        deleteElement(selectedId);
      }
    } else if (userMessage.toLowerCase().includes("color")) {
      aiResponse = "I'll change the element color to blue!";
      if (selectedElement) {
        updateElement(selectedId!, {
          properties: {
            ...selectedElement.properties,
            backgroundColor: "#3b82f6",
          },
        });
      }
    } else {
      aiResponse = `Got it! I understand you want to: "${userMessage}". Keep building! 🚀`;
    }

    setTimeout(() => {
      setCopilotMessages((prev) => [
        ...prev,
        { role: "assistant", text: aiResponse },
      ]);
    }, 500);

    setCopilotInput("");
  };

  const renderCanvasElement = (element: CanvasElement): JSX.Element => {
    const isSelected = element.id === selectedId;
    const baseStyle: React.CSSProperties = {
      padding: element.properties.padding || "1rem",
      backgroundColor: element.properties.backgroundColor,
      color: element.properties.color,
      fontSize: element.properties.fontSize,
      borderRadius: element.properties.borderRadius,
      width: element.properties.width,
      height: element.properties.height,
      border: isSelected ? "3px solid #7c3aed" : "1px solid #e5e7eb",
      cursor: "pointer",
      position: "relative",
      minHeight: "40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    };

    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      setSelectedId(element.id);
    };

    switch (element.type) {
      case "text":
        return (
          <div style={baseStyle} onClick={handleClick}>
            {element.properties.text || "Text"}
          </div>
        );
      case "button":
        return (
          <button
            style={{
              ...baseStyle,
              border: "none",
              cursor: "pointer",
              color: "#fff",
              fontWeight: "600",
            }}
            onClick={handleClick}
          >
            {element.properties.text || "Click me"}
          </button>
        );
      case "input":
        return (
          <input
            type="text"
            placeholder={element.properties.placeholder || "Enter text"}
            style={{
              ...baseStyle,
              border: "1px solid #e5e7eb",
              padding: "0.75rem",
            }}
            onClick={handleClick}
            onFocus={(e) => e.preventDefault()}
          />
        );
      case "container":
        return (
          <div
            style={{
              ...baseStyle,
              minHeight: "200px",
              flexDirection: "column",
            }}
            onClick={handleClick}
          >
            {canvas
              .filter((el) => element.children?.includes(el.id))
              .map((child) => (
                <div
                  key={child.id}
                  style={{ marginBottom: "1rem", width: "100%" }}
                >
                  {renderCanvasElement(child)}
                </div>
              ))}
          </div>
        );
      case "card":
        return (
          <div
            style={{
              ...baseStyle,
              minHeight: "150px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              flexDirection: "column",
            }}
            onClick={handleClick}
          >
            <h3 style={{ margin: "0 0 0.5rem 0" }}>Card</h3>
            <p style={{ margin: 0, fontSize: "0.875rem" }}>Card content</p>
          </div>
        );
      case "image":
        return (
          <div
            style={{
              ...baseStyle,
              minHeight: "150px",
              background: "linear-gradient(135deg, #e5e7eb, #d1d5db)",
              flexDirection: "column",
            }}
            onClick={handleClick}
          >
            🖼️ Image
          </div>
        );
      default:
        return (
          <div style={baseStyle} onClick={handleClick}>
            {element.label}
          </div>
        );
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "#f9fafb",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          padding: "1rem",
          borderBottom: "1px solid #e5e7eb",
          background: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <h2 style={{ margin: 0, fontSize: "1.125rem", fontWeight: "600" }}>
            Visual Editor
          </h2>
          <input
            type="text"
            placeholder="Project name..."
            defaultValue="My App"
            style={{
              padding: "0.5rem 0.75rem",
              border: "1px solid #e5e7eb",
              borderRadius: "0.375rem",
              fontSize: "0.875rem",
            }}
          />
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            onClick={() => setBreakpoint("mobile")}
            style={{
              padding: "0.5rem 1rem",
              background: breakpoint === "mobile" ? "#7c3aed" : "#fff",
              color: breakpoint === "mobile" ? "#fff" : "#666",
              border: "1px solid #e5e7eb",
              borderRadius: "0.375rem",
              cursor: "pointer",
              fontSize: "0.75rem",
            }}
          >
            📱 Mobile
          </button>
          <button
            onClick={() => setBreakpoint("tablet")}
            style={{
              padding: "0.5rem 1rem",
              background: breakpoint === "tablet" ? "#7c3aed" : "#fff",
              color: breakpoint === "tablet" ? "#fff" : "#666",
              border: "1px solid #e5e7eb",
              borderRadius: "0.375rem",
              cursor: "pointer",
              fontSize: "0.75rem",
            }}
          >
            📱 Tablet
          </button>
          <button
            onClick={() => setBreakpoint("desktop")}
            style={{
              padding: "0.5rem 1rem",
              background: breakpoint === "desktop" ? "#7c3aed" : "#fff",
              color: breakpoint === "desktop" ? "#fff" : "#666",
              border: "1px solid #e5e7eb",
              borderRadius: "0.375rem",
              cursor: "pointer",
              fontSize: "0.75rem",
            }}
          >
            🖥️ Desktop
          </button>
          <button
            style={{
              padding: "0.5rem 1rem",
              background: "#22c55e",
              color: "#fff",
              border: "none",
              borderRadius: "0.375rem",
              cursor: "pointer",
              fontSize: "0.875rem",
              fontWeight: "500",
            }}
          >
            Deploy
          </button>
        </div>
      </div>

      {/* Main Editor */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Left Sidebar - Components */}
        <div
          style={{
            width: "250px",
            borderRight: "1px solid #e5e7eb",
            background: "#fff",
            overflow: "y-auto",
            padding: "1rem",
          }}
        >
          <h3
            style={{
              margin: "0 0 1rem 0",
              fontSize: "0.875rem",
              fontWeight: "600",
              textTransform: "uppercase",
              color: "#999",
            }}
          >
            Components
          </h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            {COMPONENTS.map((comp) => (
              <button
                key={comp.id}
                onClick={() => addElement(comp.id)}
                style={{
                  padding: "0.75rem",
                  border: "1px solid #e5e7eb",
                  borderRadius: "0.375rem",
                  background: "#fff",
                  cursor: "pointer",
                  textAlign: "left",
                  fontSize: "0.875rem",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "#7c3aed";
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(124, 58, 237, 0.05)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "#e5e7eb";
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "#fff";
                }}
              >
                {comp.icon} {comp.name}
              </button>
            ))}
          </div>

          <h3
            style={{
              margin: "1.5rem 0 1rem 0",
              fontSize: "0.875rem",
              fontWeight: "600",
              textTransform: "uppercase",
              color: "#999",
            }}
          >
            Elements on Canvas
          </h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            {canvas.map((el) => (
              <div
                key={el.id}
                onClick={() => setSelectedId(el.id)}
                style={{
                  padding: "0.75rem",
                  borderRadius: "0.375rem",
                  background: el.id === selectedId ? "#7c3aed" : "#f3f4f6",
                  color: el.id === selectedId ? "#fff" : "#333",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  fontWeight: "500",
                }}
              >
                {el.label}
              </div>
            ))}
          </div>
        </div>

        {/* Center Canvas */}
        <div
          style={{
            flex: 1,
            overflow: "auto",
            background: "#f0f0f0",
            padding: "2rem",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
          }}
          onClick={() => setSelectedId(null)}
        >
          <div
            style={{
              width:
                breakpoint === "mobile"
                  ? "375px"
                  : breakpoint === "tablet"
                    ? "768px"
                    : "100%",
              maxWidth: breakpoint === "desktop" ? "1200px" : undefined,
              background: "#fff",
              borderRadius: "0.5rem",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              padding: "2rem",
              minHeight: "600px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {canvas.map((el) => (
              <div key={el.id} style={{ marginBottom: "1rem" }}>
                {renderCanvasElement(el)}
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Properties & Copilot */}
        <div
          style={{
            width: "320px",
            borderLeft: "1px solid #e5e7eb",
            background: "#fff",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {selectedElement && (
            <div
              style={{
                flex: 1,
                borderBottom: "1px solid #e5e7eb",
                overflow: "y-auto",
                padding: "1rem",
              }}
            >
              <h3
                style={{
                  margin: "0 0 1rem 0",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  color: "#999",
                }}
              >
                Properties
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.75rem",
                      fontWeight: "600",
                      marginBottom: "0.25rem",
                      color: "#666",
                    }}
                  >
                    Label
                  </label>
                  <input
                    type="text"
                    value={selectedElement.label}
                    onChange={(e) =>
                      updateElement(selectedId!, { label: e.target.value })
                    }
                    style={{
                      width: "100%",
                      padding: "0.5rem",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.375rem",
                      fontSize: "0.875rem",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                {selectedElement.type === "text" && (
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.75rem",
                        fontWeight: "600",
                        marginBottom: "0.25rem",
                        color: "#666",
                      }}
                    >
                      Text Content
                    </label>
                    <textarea
                      value={selectedElement.properties.text || ""}
                      onChange={(e) =>
                        updateElement(selectedId!, {
                          properties: {
                            ...selectedElement.properties,
                            text: e.target.value,
                          },
                        })
                      }
                      style={{
                        width: "100%",
                        padding: "0.5rem",
                        border: "1px solid #e5e7eb",
                        borderRadius: "0.375rem",
                        fontSize: "0.75rem",
                        boxSizing: "border-box",
                        minHeight: "60px",
                        fontFamily: "inherit",
                        resize: "vertical",
                      }}
                    />
                  </div>
                )}

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.75rem",
                      fontWeight: "600",
                      marginBottom: "0.25rem",
                      color: "#666",
                    }}
                  >
                    Font Size
                  </label>
                  <input
                    type="text"
                    value={selectedElement.properties.fontSize || "1rem"}
                    onChange={(e) =>
                      updateElement(selectedId!, {
                        properties: {
                          ...selectedElement.properties,
                          fontSize: e.target.value,
                        },
                      })
                    }
                    style={{
                      width: "100%",
                      padding: "0.5rem",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.375rem",
                      fontSize: "0.875rem",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.75rem",
                      fontWeight: "600",
                      marginBottom: "0.25rem",
                      color: "#666",
                    }}
                  >
                    Background Color
                  </label>
                  <input
                    type="color"
                    value={
                      selectedElement.properties.backgroundColor || "#ffffff"
                    }
                    onChange={(e) =>
                      updateElement(selectedId!, {
                        properties: {
                          ...selectedElement.properties,
                          backgroundColor: e.target.value,
                        },
                      })
                    }
                    style={{
                      width: "100%",
                      height: "40px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.375rem",
                      cursor: "pointer",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.75rem",
                      fontWeight: "600",
                      marginBottom: "0.25rem",
                      color: "#666",
                    }}
                  >
                    Padding
                  </label>
                  <input
                    type="text"
                    value={selectedElement.properties.padding || "1rem"}
                    onChange={(e) =>
                      updateElement(selectedId!, {
                        properties: {
                          ...selectedElement.properties,
                          padding: e.target.value,
                        },
                      })
                    }
                    style={{
                      width: "100%",
                      padding: "0.5rem",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.375rem",
                      fontSize: "0.875rem",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <button
                  onClick={() => {
                    if (selectedId && selectedId !== "1") {
                      deleteElement(selectedId);
                    }
                  }}
                  style={{
                    padding: "0.75rem",
                    background: "#fee2e2",
                    color: "#dc2626",
                    border: "none",
                    borderRadius: "0.375rem",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "0.875rem",
                  }}
                >
                  🗑️ Delete Element
                </button>
              </div>
            </div>
          )}

          {/* Copilot */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "1rem", borderBottom: "1px solid #e5e7eb" }}>
              <h3
                style={{ margin: 0, fontSize: "0.875rem", fontWeight: "600" }}
              >
                💬 AI Copilot
              </h3>
            </div>
            <div
              style={{
                flex: 1,
                overflow: "y-auto",
                padding: "1rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {copilotMessages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                    background: msg.role === "user" ? "#7c3aed" : "#f3f4f6",
                    color: msg.role === "user" ? "#fff" : "#333",
                    padding: "0.75rem",
                    borderRadius: "0.375rem",
                    fontSize: "0.875rem",
                    maxWidth: "90%",
                    wordWrap: "break-word",
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>
            <div
              style={{
                padding: "1rem",
                borderTop: "1px solid #e5e7eb",
                display: "flex",
                gap: "0.5rem",
              }}
            >
              <input
                type="text"
                value={copilotInput}
                onChange={(e) => setCopilotInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendCopilotMessage();
                }}
                placeholder="Ask me anything..."
                style={{
                  flex: 1,
                  padding: "0.5rem",
                  border: "1px solid #e5e7eb",
                  borderRadius: "0.375rem",
                  fontSize: "0.875rem",
                  boxSizing: "border-box",
                }}
              />
              <button
                onClick={sendCopilotMessage}
                style={{
                  padding: "0.5rem 0.75rem",
                  background: "#7c3aed",
                  color: "#fff",
                  border: "none",
                  borderRadius: "0.375rem",
                  cursor: "pointer",
                  fontSize: "1rem",
                }}
              >
                📤
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
