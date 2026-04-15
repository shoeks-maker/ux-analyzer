export default function ApiKeyInput({ value, onChange }) {
  return (
    <div className="api-key-wrap">
      <input
        type="password"
        placeholder="🔑 Gemini API Key (AIzaSy..., of typ 'demo')"
        value={value}
        onChange={onChange}
        className="input-field"
        style={{
          borderColor: value ? "#10b98133" : "#ef444433",
          background: value ? "#064e3b11" : "#7f1d1d11",
        }}
      />
    </div>
  );
}
