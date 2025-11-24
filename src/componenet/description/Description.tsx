import Ketabrah from "../../assets/images/ketabrah.svg"
const Main = ()=>{
return(
    
    <div className="flex flex-col items-center p-7   gap-7  h-full  w-screen  bg-white ">
        <div className="">
            <img src={Ketabrah} className="w-35  " />
<p className="pt-2  font-bold text-black"> کتابراه </p>
        </div>
        <div>
       <span className="text-black font-bold text-3xl">هزاران کتاب الکترونیک و کتاب صوتی در جیب شما</span>
        </div>
        <div className="gap-2 w-200">
            <h2 className=" font-bold text-black ">کتابراه پلی است میان شما و جهانِ بی‌پایانِ داستان‌ها، اندیشه‌ها و تجربه‌ها. هزاران کتاب الکترونیک و کتاب صوتی از نویسندگان و ناشران برتر در کتابراه گرد آمده‌اند تا بتوانید در هر زمان و مکانی بخوانید و بشنوید. همین حالا به میلیون‌ها کاربر کتابراه بپیوندید و تجربه‌ای تازه از مطالعه را آغاز کنید  
                

            </h2>
        </div>
        <div>
            <button className="border border-2 hover:border-emerald-500 hover:text-emerald-500 text-black  " type="button">نصب رایگان اپلیکیشن کتابراه  </button>
        </div>

    </div>
)
} 
export default Main