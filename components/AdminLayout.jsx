import Navbar from "./Navbar";

export default function AdminLayout({ children }) {
  return (
    <div className="adminContainer">
      <Navbar />
      {children}
    </div>
  );
}
