
const Book = ({book1,title}:{book1:string,title:string} )=>{

    return(
<div className={` flex flex-col gap-1  rounded-xl cursor-pointer`}>
    
<img src={book1} alt="book"  className=" h-35 w-30  rounded-xl" />
<p className="text-black font-bold  ">{title}</p>
</div>

    );
};
export default Book;