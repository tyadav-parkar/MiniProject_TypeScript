  import React from "react";
  import "./Loader.css";

  interface LoaderProps {
    type?: "full" | "bottom";
  }

  const Loader: React.FC<LoaderProps> = ({ type = "full" }) => {
    return (
      <div className={type === "full" ? "full-loader" : "bottom-loader"}>
        <div className="spinner"></div>
      </div>
    );
  };

  export default Loader;
