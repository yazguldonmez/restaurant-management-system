import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom';
import api from '~/services/axios'
import Button from '~/components/Button';

export default function Sidebar({ sidebarOpen }) {
  const [menus, setMenus] = useState([])
  const [openMenuId, setOpenMenuId] = useState()
  const [isMenuActive, setIsMenuActive] = useState(false)

  const fetchMenuItems = async () => {
    try {
      const response = await api.get(`/api/dashboard/menu`);
      setMenus(response.data.menus)
      console.log('mneu item:', response.data.menus)
    } catch (error) {
      console.log(error)
    }
  }

  const handleClick = (id) => {
    if (id === openMenuId) {
      setOpenMenuId(null)
    } else {
      setOpenMenuId(id)

    }
  }

  useEffect(() => {
    fetchMenuItems()
  }, []);
  return (
    <>
      {/* <!-- Main Sidebar Container --> */}
      <aside className="main-sidebar sidebar-dark-primary elevation-4">
        {/* <!-- Brand Logo --> */}
        <a href="index3.html" className="brand-link">
          <img src="dist/img/AdminLTELogo.png" alt="AdminLTE Logo" className="brand-image img-circle elevation-3" style={{ opacity: 0.8 }} />
          <span className="brand-text font-weight-light">AdminLTE 3</span>
        </a>

        {/* <!-- Sidebar --> */}
        <div className="sidebar os-host os-theme-light os-host-overflow os-host-overflow-y os-host-resize-disabled os-host-transition os-host-overflow-x">
          {/* <!-- Sidebar user panel (optional) --> */}
          <div className="user-panel mt-3 pb-3 mb-3 d-flex">
            <div className="image">
              <img src="dist/img/user2-160x160.jpg" className="img-circle elevation-2" alt="User Image" />
            </div>
            <div className="info">
              <a href="#" className="d-block">Alexander Pierce</a>
            </div>
          </div>

          {/* <!-- SidebarSearch Form --> */}
          <div className="form-inline">
            <div className="input-group" data-widget="sidebar-search">
              <input className="form-control form-control-sidebar" type="search" placeholder="Search" aria-label="Search" />
              <div className="input-group-append">
                <button className="btn btn-sidebar">
                  <i className="fas fa-search fa-fw"></i>
                </button>
              </div>
            </div>
          </div>

          {/* <!-- Sidebar Menu --> */}
          <nav className="mt-2">
            <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
              {/* <!-- Add icons to the links using the .nav-icon className */}
              {/* with font-awesome or any other icon font library --> */}

              {menus.map((menu) => {
                let children = []
                if (menu.parent_id === null) {
                  children = menus.filter((child) => {
                    return menu.id === child.parent_id
                  })
                  console.log(children)
                } else {
                  return null;
                }
                return (
                  children.length > 0 ? (
                    <li className={`nav-item has-treeview ${openMenuId === menu.id ? "menu-open" : ""}`} key={menu.id}>
                      <a href="#" className="nav-link" onClick={() => handleClick(menu.id)}>
                        <i className="nav-icon fas fa-box" />
                        <p>
                          {menu.title} 
                          <i className="right fas fa-angle-left" />
                        </p>
                      </a>

                      <ul className="nav nav-treeview">
                        {children.map((child) => (
                          <li className="nav-item has-child" key={child.id}>
                            <a href={child.url} className="nav-link">
                              {child.icon && (<i className={child.icon} />)}
                              <p>{child.title}</p>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ) :

                    (<li className="nav-item" key={menu.id}>
                      <NavLink to={ menu.url} className="nav-link">
                        {menu.icon &&
                          <i className={menu.icon}></i>
                        }
                        <p>{menu.title}</p>
                      </NavLink>
                    </li>)
                )
              }
              )}
            </ul>
          </nav>
          {/* <!-- /.sidebar-menu --> */}
        </div >
        {/* <!-- /.sidebar --> */}
      </aside >
    </>
  )
}