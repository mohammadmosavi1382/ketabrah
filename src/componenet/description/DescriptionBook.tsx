import Book from "../book/Book";
import logo from "../../assets/images/book1.jpg"
import elon from "../../assets/images/elonmask.png"
import estiv from "../../assets/images/estiv.jpg"
import Bishor from "../../assets/images/bishori.jpg"
import shabhaye from "../../assets/images/shabhaye.jpg"
import mokafat from "../../assets/images/jenayat.jpg"
import marg from "../../assets/images/marg.jpeg"
import shab from "../../assets/images/shabsarab.jpg"
import roshd from "../../assets/images/zehniatroshd.jpg"
import jorj  from "../../assets/images/1984.jpeg"
import bamdad from "../../assets/images/bamdad.jpg"
import hich from "../../assets/images/hich.jpeg"
import telmase from "../../assets/images/telmase.jpeg"
import maradona from "../../assets/images/maradona.jpeg"
const Slider = () => {
return(
<div className="w-screen  flex flex-col gap-5  items-center p-4 bg-gray-200">
<div className="flex flex-row gap-5 ">
<Book book1={logo} title="معجزه شکر گذاری "/>
<Book  book1={elon} title="زندگینامه ایلان ماسک"/>
<Book book1={shabhaye} title="شب های روشن"/>
<Book book1={marg} title="مرگ ایوان ایلیچ"/>
<Book book1={roshd} title="ذهنیت رشد "/>
<Book book1={jorj} title="1984"/>
<Book book1={telmase} title="تلماسه "/>
</div>
<div className="flex flex-row gap-5 ">
<Book book1={estiv} title="زندگینامه استیوجابز "/>
<Book book1={Bishor} title="بیشعوری "/>
<Book book1={mokafat} title="جنایت و مکافات "/>
<Book book1={shab} title="شب های سراب "/>
<Book book1={bamdad} title="بامداد خمار "/>
<Book book1={hich} title="هیچ و پوچ"/>
<Book book1={maradona} title="مارادونا"/>
</div>
</div>

)

}
export default Slider;