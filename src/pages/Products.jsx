import React from "react";
import Layout from "../components/Layout";

const Products = () => {
  const products = [
    {
      name: "ขัดผิวสมุนไพร",
      duration: "1 ชั่วโมง",
      price: "850 บาท",
      description:
        "การขัดผิวด้วยสมุนไพรไทยแท้ เช่น ขมิ้น น้ำผึ้ง มะขามเปียก และน้ำนม ช่วยผลัดเซลล์ผิวที่ตายแล้วให้หลุดออก เผยผิวใหม่ที่นุ่มและกระจ่างใส พร้อมกลิ่นหอมอ่อน ๆ จากสมุนไพรธรรมชาติ.",
      image: "/images/scrub.jpg",
    },
    {
      name: "นวดคอ บ่า ไหล่",
      duration: "1 ชั่วโมง",
      price: "400 บาท",
      description:
        "เน้นคลายกล้ามเนื้อบริเวณคอ บ่า และไหล่ เหมาะสำหรับผู้ที่มีอาการปวดจากการทำงานหน้าคอมพิวเตอร์หรือยกของหนัก ช่วยให้เลือดไหลเวียนดีขึ้นและลดอาการตึง.",
      image: "/images/neck-shoulder.jpg",
    },
    {
      name: "นวดประคบสมุนไพร",
      duration: "2 ชั่วโมง",
      price: "900 บาท",
      description:
        "ใช้ลูกประคบสมุนไพรอุ่น ๆ กดนวดตามร่างกาย เพื่อช่วยคลายกล้ามเนื้อ ลดอาการปวดเมื่อย และบรรเทาอาการอักเสบจากกล้ามเนื้อที่ใช้งานหนัก.",
      image: "/images/herbal-compress.jpg",
    },
    {
      name: "นวดฝ่าเท้า",
      duration: "1 ชั่วโมง",
      price: "400 บาท",
      description:
        "ช่วยกระตุ้นการไหลเวียนของโลหิต บรรเทาอาการเหน็บชา และฟื้นฟูพลังงานของร่างกาย ผ่านการกดจุดสะท้อนต่าง ๆ บนฝ่าเท้า.",
      image: "/images/foot-massage.jpg",
    },
    {
      name: "นวดอโรมาเธอราปี",
      duration: "1 ชั่วโมง",
      price: "900 บาท",
      description:
        "นวดน้ำมันหอมระเหยกลิ่นละมุน เพื่อการผ่อนคลายทั้งร่างกายและจิตใจ ช่วยลดความเครียด ฟื้นฟูสมดุลร่างกาย และเพิ่มความสดชื่น.",
      image: "/images/aroma.jpg",
    },
    {
      name: "นวดแผนไทย",
      duration: "1 ชั่วโมง",
      price: "400 บาท",
      description:
        "การนวดไทยแบบดั้งเดิมที่ผสมผสานการกด การบีบ และการยืดกล้ามเนื้อ เหมาะสำหรับผู้ที่ต้องการคลายความเมื่อยล้าและเพิ่มความยืดหยุ่นให้ร่างกาย.",
      image: "/images/thai-massage.jpg",
    },
  ];

  return (
    <Layout>
      <div className="py-10">
        <h1 className="font-bold text-4xl text-yellow-800 text-center mb-4">
          รายการคอร์สนวดเพื่อสุขภาพ
        </h1>
        <p className="text-center text-yellow-700 mb-10">
          ผ่อนคลายไปกับศาสตร์แห่งการนวดจากธรรมชาติ ด้วยสมุนไพรแท้และพนักงานมืออาชีพ
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {products.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border border-yellow-100 hover:shadow-lg transition overflow-hidden"
            >
              {/* ส่วนของรูปภาพ */}
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* ส่วนของรายละเอียด */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-yellow-800 mb-2">{item.name}</h2>
                <p className="text-gray-700 mb-2">{item.duration}</p>
                <p className="text-yellow-700 font-semibold mb-3">{item.price}</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Products;
