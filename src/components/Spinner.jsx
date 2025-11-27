export default function Spinner({ size = 40, color = "#2563eb" }) {
    return (
        <div className="flex justify-center items-center py-10">
            <div
                className="animate-spin rounded-full border-4 border-t-transparent"
                style={{
                    width: size,
                    height: size,
                    borderColor: color,
                    borderTopColor: "transparent",
                }}
            ></div>
        </div>
    );
}
