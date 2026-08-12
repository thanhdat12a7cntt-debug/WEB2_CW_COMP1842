import React from "react";
// ✅ Đã xóa NavBtn và NavBtnLink khỏi danh sách import
import {
  Nav,
  NavLink,
  Bars,
  NavMenu,
} from "../NavBarElements";

const Navbar = () => {
  return (
    <>
      <Nav>
        <Bars />
        <NavMenu>
          <NavLink to="/">
            Home
          </NavLink>
          <NavLink to="/helps/create">
            Create Help
          </NavLink>
          <NavLink to="/helps/quiz">
            Quiz
          </NavLink>
        </NavMenu>
      </Nav>
    </>
  );
};

export default Navbar;