import React from "react";
import Layout from "../components/Layout";
import banner from "../assets/images/banner.jpg";

const Home = () => {
  const massageList = [
    { name: "ขัดผิวสมุนไพร", duration: "1 ชั่วโมง", price: "850 บาท" },
    { name: "นวดคอ บ่า ไหล่", duration: "1 ชั่วโมง", price: "400 บาท" },
    { name: "นวดประคบสมุนไพร", duration: "2 ชั่วโมง", price: "900 บาท" },
    { name: "นวดฝ่าเท้า", duration: "1 ชั่วโมง", price: "400 บาท" },
    { name: "นวดฝ่าเท้า และ คอ บ่า ไหล่", duration: "1.30 ชั่วโมง", price: "600 บาท" },
    { name: "นวดอโรมาเธอราปี", duration: "1 ชั่วโมง", price: "900 บาท" },
    { name: "นวดอโรมาเธอราปีและขัดผิวสมุนไพร", duration: "2 ชั่วโมง", price: "1,700 บาท" },
    { name: "นวดแผนไทย", duration: "1 ชั่วโมง", price: "400 บาท" },
    { name: "นวดแผนไทย และนวดคอ บ่า ไหล่", duration: "2 ชั่วโมง", price: "800 บาท" },
    { name: "นวดแผนไทย และนวดฝ่าเท้า", duration: "2 ชั่วโมง", price: "800 บาท" },
  ];

  return (
    <Layout>
      {/* 🔸 แบนเนอร์ */}
      <div className="relative w-full h-[400px] mb-10">
        <img
          src={banner} alt="Banner"className="w-full h-full object-cover rounded-b-2xl"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">บุญโฮมนวดเพื่อสุขภาพ</h1>
          <p className="text-lg md:text-xl max-w-2xl">
            ผ่อนคลายทั้งกายและใจ ด้วยสัมผัสแห่งการบำบัดจากธรรมชาติ
          </p>
        </div>
      </div>

      {/* 🔸 เนื้อหาหลัก */}
      <div className="text-center py-10">
        <h2 className="text-2xl font-semibold text-yellow-800 mb-6">รายการคอร์สนวดของเรา</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
          {massageList.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 border border-yellow-100 hover:shadow-lg hover:bg-yellow-50 transition"
            >
              <h3 className="text-xl font-bold text-yellow-800 mb-2">{item.name}</h3>
              <p className="text-gray-700">{item.duration}</p>
              <p className="text-yellow-700 font-semibold mt-2">{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Home;
