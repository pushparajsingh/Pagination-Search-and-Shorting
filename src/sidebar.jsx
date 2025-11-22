import { useState } from "react";
import "./App.css";

function App() {
  const [sideBar, setSideBar] = useState(data);
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(null);

  const handleSubItem = (i) => {
    setIndex(i);
    setSubIndex(null);
  };

  const handleNestedSubItem = (e, j) => {
    e.stopPropagation();
    setSubIndex(j);
  };

  return (
    <>
      {sideBar.menu.map((item, i) => (
        <div key={i}>
          <h2 onClick={() => handleSubItem(i)}>
            <b>{item.title}</b>
          </h2>
          <div>
            {i == index &&
              sideBar.menu[index].children.map((item2, j) => (
                <div key={j}>
                  <p onClick={(e) => handleNestedSubItem(e, j)}>
                    {item2.title}
                  </p>
                  {i == index &&
                    j == subIndex &&
                    sideBar.menu[index].children[subIndex]?.children?.map(
                      (item3, k) => <p key={k}>{item3.title}</p>
                    )}
                </div>
              ))}
          </div>
        </div>
      ))}
    </>
  );
}

export default App;

const data = {
  menu: [
    {
      title: "Shop Information",
      path: "/shop-information",
      children: [
        { title: "Overview", path: "/shop-information/overview" },
        { title: "Hours", path: "/shop-information/hours" },
        { title: "Address", path: "/shop-information/address" },
        { title: "Parking", path: "/shop-information/parking" },
        { title: "Nearby Transport", path: "/shop-information/transport" },
        { title: "Contact Us", path: "/shop-information/contact" },
        { title: "Website", path: "/shop-information/website" },
      ],
    },
    {
      title: "Services",
      path: "/services",
      children: [
        { title: "Classic Haircuts", path: "/services/classic-haircuts" },
        { title: "Beard Trims & Shaping", path: "/services/beard-trims" },
        { title: "Haircut + Beard Packages", path: "/services/haircut-beard" },
        { title: "Kids Cuts", path: "/services/kids-cuts" },
        { title: "Wash & Styling", path: "/services/wash-styling" },
        { title: "Hot Towel Shaves", path: "/services/hot-towel" },
      ],
    },
    {
      title: "Pricing",
      path: "/pricing",
      children: [
        { title: "Haircut", path: "/pricing/haircut" },
        { title: "Beard Trim", path: "/pricing/beard-trim" },
        { title: "Haircut + Beard", path: "/pricing/haircut-beard" },
        { title: "Kids Cut", path: "/pricing/kids-cut" },
        { title: "Hot Towel Shave", path: "/pricing/hot-towel" },
        { title: "Wash & Style", path: "/pricing/wash-style" },
      ],
    },
    {
      title: "Appointments",
      path: "/appointments",
      children: [
        { title: "Walk-ins", path: "/appointments/walk-ins" },
        { title: "Online Booking", path: "/appointments/online" },
        {
          title: "Default Durations",
          path: "/appointments/durations",
          children: [
            { title: "Haircut (30m)", path: "/appointments/durations/haircut" },
            {
              title: "Beard Trim (20m)",
              path: "/appointments/durations/beard-trim",
            },
            {
              title: "Haircut + Beard (45m)",
              path: "/appointments/durations/haircut-beard",
            },
            {
              title: "Kids Cut (25m)",
              path: "/appointments/durations/kids-cut",
            },
            {
              title: "Styling/Wash (20m)",
              path: "/appointments/durations/styling",
            },
          ],
        },
      ],
    },
    {
      title: "FAQ",
      path: "/faq",
      children: [
        { title: "Walk-ins", path: "/faq/walk-ins" },
        { title: "Online Booking", path: "/faq/online-booking" },
        { title: "Payments", path: "/faq/payments" },
        { title: "Packages", path: "/faq/packages" },
        { title: "Location", path: "/faq/location" },
        { title: "Parking", path: "/faq/parking" },
      ],
    },
    {
      title: "Booking Flow",
      path: "/booking-flow",
      children: [
        { title: "Step 1: Greeting", path: "/booking-flow/greeting" },
        {
          title: "Step 2: Identify Intent",
          path: "/booking-flow/identify-intent",
        },
        { title: "Step 3: Confirmation", path: "/booking-flow/confirmation" },
      ],
    },
  ],
};
