import { useEffect, useState } from "react";

function MessageBubble({ item }) {
    const [displayText, setDisplayText] = useState(
        item.role === "assistant" ? "" : item.content
    );

    useEffect(() => {
        if (item.role === "assistant") {
            let i = 0;
            const interval = setInterval(() => {
                setDisplayText(item.content.slice(0, i + 1));
                i++;
                if (i >= item.content.length) clearInterval(interval);
            }, 30); // tốc độ đánh chữ
            return () => clearInterval(interval);
        }
    }, [item]);

    return (
        <div
            className={`fade-in flex flex-col ${
                item.role === "assistant" ? "items-start" : "items-end"
            }`}
        >
            <div
                className={`${
                    item.role === "assistant"
                        ? "mt-7 mr-auto text-white"
                        : "mt-11 bg-gradient-to-r from-purple-600 to-pink-600 ml-auto text-white"
                } p-3 rounded-2xl max-w-[600px] gap-2.5 whitespace-pre-wrap`}
            >
                {displayText}
                {item.role === "assistant" && displayText.length < item.content.length && (
                    <span className="animate-pulse">▋</span> // con trỏ nhấp nháy
                )}
            </div>
        </div>
    );
}
export default MessageBubble