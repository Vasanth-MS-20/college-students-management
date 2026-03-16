import { NavLink } from "react-router-dom"
import { type IconType } from "react-icons";
import { IoHome } from "react-icons/io5";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { FaUserShield } from "react-icons/fa";
import { PiUserSquareFill } from "react-icons/pi";
import { PiUsersThreeFill } from "react-icons/pi";
import { HiClipboardDocumentList } from "react-icons/hi2";
import { IoStar } from "react-icons/io5";
import { GiMoneyStack } from "react-icons/gi";

type MenuItemProps = {
  to: string
  icon: IconType 
  isOpen: boolean
  title: string
}
const MenuItem = ({to, icon: Icon, isOpen, title}: MenuItemProps ) => {

  return (
    <li className="mb-2 d-flex align-items-center gap-2">
      <NavLink
        to={to}
        replace
        className="text-decoration-none text-white d-flex justify-content-center align-items-center gap-2"
      >
        <Icon size={20} color="white" className="icon" />
        {isOpen && <span>{title}</span>}
      </NavLink>
    </li> 
  )
}
  
const DashboardMenus = ({isOpen}: {isOpen: boolean}) => {

  const { user } = useSelector((state: RootState) => state.auth)

  return (
    <nav>
      <ul className="list-unstyled ps-1 menus">
        <MenuItem to={'/dashboard/index'} isOpen={isOpen} title={'Index'} icon={IoHome} />
        {user?.role === 'ADMIN' && <MenuItem to={'/dashboard/users'} isOpen={isOpen} title={'Users'} icon={FaUserShield} />}
        <MenuItem to={'/dashboard/students'} isOpen={isOpen} title={'Students'} icon={PiUsersThreeFill} />
        <MenuItem to={'/dashboard/documents'} isOpen={isOpen} title={'Documents'} icon={HiClipboardDocumentList} />
        <MenuItem to={'/dashboard/marks'} isOpen={isOpen} title={'Marks'} icon={IoStar} />
        <MenuItem to={'/dashboard/fees'} isOpen={isOpen} title={'Fees'} icon={GiMoneyStack} />
        <MenuItem to={'/dashboard/profile'} isOpen={isOpen} title={'Profile'} icon={PiUserSquareFill} />

        {/* {(user?.role === 'ADMIN') && <MenuItem to={'/reports'} isOpen={isOpen} title={'Reports'} icon={TbReportSearch} />} */}
      </ul>
    </nav>
  )
}

export default DashboardMenus