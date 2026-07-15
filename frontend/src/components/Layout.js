import React from "react";
import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";

export default function Layout({ children }) {
  return (
    <div className="d-flex">
      <div style={{ width: "250px" }}>
        <Sidebar />
      </div>
      <div className="flex-grow-1">
        <TopNavbar />
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
