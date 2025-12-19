import { useState } from "react";

import IMG_2185 from "./assets/IMG_2185.JPG";
import IMG_2186 from "./assets/IMG_2186.JPG";
import IMG_2188 from "./assets/IMG_2188.JPG";
import IMG_2191 from "./assets/IMG_2191.JPG";
import IMG_2192 from "./assets/IMG_2192.JPG";
import IMG_2193 from "./assets/IMG_2193.JPG";

function App() {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    message: [],
    question: "",
  });
const handleCheckboxChange = (e) => {
  const { value, checked } = e.target;

  setFormData((prev) => ({
    ...prev,
    message: checked
      ? [...prev.message, value] // add
      : prev.message.filter((item) => item !== value), // remove
  }));
};

  const reasons = [
  "You like this fragrance",
  "Attractive packaging",
  "Affordable price",
  "Brand name sounds good",
  
];

  const images = [
    { name: "Clean Master", src: IMG_2185 , desc:"Lemon • ",price:"149"},
    { name: "Go Clean", src: IMG_2186 ,desc:"Rose • ",price:"199"},
    { name: "Clean Home", src: IMG_2188 ,desc:"Rose • ",price:"139"},
    { name: "Safai Plus+", src: IMG_2191 ,desc:"Lavender • ",price:"99"},
    { name: "Ujwal", src: IMG_2192,desc:"Sandalwood • " ,price:"299"},
    { name: "Pro Clean", src: IMG_2193,desc:"Aqua • " ,price:"140"},
  ];

 const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    image: selected.name,
    name: formData.name,
    message: formData.message,
    question: formData.question,
  };

  try {
    const res = await fetch("http://localhost:5000/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    console.log("Server response:", data);

    alert("Feedback successfully sent!");
  } catch (error) {
    console.error("Error sending feedback:", error);
    alert("Something went wrong");
  }
};

  return (
  
    <div className="app py-20 overflow-x-scroll overflow-y-hidden bg-zinc-700 text-white w-[100vw] h-[100%]">
      {/* STEP 1 */}
      {step === 1 && (
        <><div className="w-[100vw] h-[100vh] text-center flex justify-top items-center center flex-col">
           <h1 className="text-5xl font-semibold">We value your feedback</h1>
           <div className="w-[100vw] p-5 text-center">
            <p className="text-center text-lg leading-none">You use floor cleaner daily for cleaning your home. One day, you realize that your floor cleaner has finished. During your weekly grocery shopping at a mart, you go to buy a new floor cleaner.
              <br/>
              <br/>

At the store, you see six different floor cleaner options available on the shelf. You do not have any fixed brand preference and must choose one product from the available options.
<br/>
<br/>
You are a typical buyer who usually selects products based on certain criteria that come to mind at the moment—such as packaging, fragrance, price, appearance, or perceived effectiveness—rather than brand loyalty.

Please select one product and be prepared to explain the reason why you chose it. </p>
           </div>
          
          <button className="mt-3"  onClick={() => setStep(2)}>
            <span className="bg-white text-zinc-600 px-4 py-2 text-2xl outline:none border:none rounded-[9px] font-light">
              Next
              </span></button>
        </div>
         
        </>
      )}

      {/* STEP 2 */}
     {step === 2 && (
  <>
    <h2 className="text-3xl text-center" style={{ marginBottom: "10px" }}>Choose a product</h2>
    <p className="text-center text-xl text-gray-400 mb-3">
      Tap on a product to select and click on continue at bottom
    </p>
    <p className="text-center text-xl text-gray-400"style={{ marginBottom: "20px" }}>
      Scroll
    </p>

    <div className="card-grid p-5">
      {images.map((img, index) => (
        <div
          key={img.name}
          className={`product-card bg-zinc-800 rounded-xl border p-2 mb-4 transition-all duration-200 cursor-pointer
  ${
    selected?.name === img.name
      ? "border-emerald-500 ring-4 ring-emerald-500/40 scale-[1.02]"
      : "border-zinc-700"
  }
`}

          onClick={() => setSelected(img)}
        >
          <img className="rounded-lg" src={img.src} alt={img.name} />

          <div className="card-body">
            <h4 className="font-semibold text-xl">{img.name}</h4>
            <p className="text-zinc-200">{img.desc} Floor Cleaner :  <span className="font-bold text-white">
              1 Litre</span></p>
            <span className="price font-semibold text-xl">₹{img.price}</span>
          </div>
        </div>
      ))}
    </div>
<div className="w-[100%] flex justify-center">
   <button
      className="primary-btn bg-emerald-700 text-2xl px-20 py-3 rounded-lg"
      disabled={!selected}
      onClick={() => setStep(3)}
    >
      Continue
    </button>
</div>
   </>
)}

      {/* STEP 3 */}
      {step === 3 && selected && (
        <>
        <div className="w-[100vw] p-5">

        
          <h2 className="text-3xl w-[100%] mt-5 text-center absolute top-0">Your Feedback</h2>

          {/* Selected Image */}
        
           
        <div
          key={selected.name}
          className={`product-card bg-zinc-800 rounded-xl border p-2 mb-4 transition-all duration-200 cursor-pointer
`}


        >
          <img className="rounded-lg" src={selected.src} alt={selected.name} />

          <div className="card-body">
            <h4 className="font-semibold text-xl">{selected.name}</h4>
            <p className="text-zinc-200">{selected.desc} Floor Cleaner :  <span className="font-bold text-white">
              1 Litre</span></p>
            <span className="price font-semibold text-xl">₹{selected.price}</span>
          </div>
        </div>
    
          

          {/* Feedback Form */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "10px" }}>
              <label className="text-xl font-semibold ">Enter Your Name</label>
              <input
              className="bg-zinc-800 w-full p-2 py-2 mt-3"
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              
              />
            </div>

           <div className="px-2 mt-10" >
  <label className="text-xl font-semibold" style={{ display: "block", marginBottom: "8px" }}>
    Why You Selected This Product?
  </label>
  {reasons.map((reason, index) => (
    <div className="text-lg" key={index} style={{ marginBottom: "6px" }}>
      <label className="flex justify-start items-center text-zinc-300" style={{ cursor: "pointer" }}>
        <input
          className="w-6 h-6 accent-blue-600"
          type="checkbox"
          value={reason}
          checked={formData.message.includes(reason)}
          onChange={handleCheckboxChange}
          style={{ marginRight: "8px" }}
        />
        {reason}
      </label>
    </div>
  ))}
</div>

 <div className="px-2 mt-10">
  <label className="text-xl font-semibold" >What's your criteria when you buy floor cleaner?</label>
              <input
              className="bg-zinc-800 w-full p-2 py-2 mt-3"
                type="text"
                placeholder="eg - fragrance,price,etc."
                value={formData.question}
                onChange={(e) =>
                  setFormData({ ...formData, question: e.target.value })
                }
              
              />
            </div>
<div className="w-[100%] flex justify-center mt-10">
     <button className="bg-emerald-800 w-60 py-2 text-xl font-semibold rounded-lg" type="submit">Submit</button>
</div>
         
          </form>
          </div>
        </>
      )}
    </div>
    
  );
}

export default App;
