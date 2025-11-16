import { useEffect } from "react";

export default function TableauEmbed({ src, width = "100%", height = "700px" }) {
  useEffect(() => {
    // load tableau script only once
    const scriptId = "tableau-api";

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.src = "https://prod-in-a.online.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js";
      script.id = scriptId;
      script.type = "module";
      document.body.appendChild(script);
    }
  }, []);

  return (
    <tableau-viz
      src={src}
      width={width}
      height={height}
      hide-tabs="true"
      toolbar="bottom"
    ></tableau-viz>
  );
}
