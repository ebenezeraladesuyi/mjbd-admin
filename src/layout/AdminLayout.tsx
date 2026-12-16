
import { useState } from "react";
import AdminTopbar from "../componet/block/AdminTopbar";
import AdminSidebar from "../componet/block/AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = ({

}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [, setActivePage] = useState("Dashboard");

  return (
    <div className="min-h-screen bg-[#03040ee7]">

      <AdminTopbar
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
      
      />

     

      <div className="flex  min-h-[calc(100vh-76px)]  ">

        <AdminSidebar
          isOpen={sidebarOpen}
          // activePage={activePage}
          onNavigate={setActivePage}
          onClose={() => setSidebarOpen(false)}
        />

          <Outlet/> 

       

      </div>
    </div>
  );
};

export default AdminLayout;
