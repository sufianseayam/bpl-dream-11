import  dollar from "../../assets/dollar 1.jpg"

const Navbar = ({coin}) => {
    return (
        
<div className="flex container mx-auto">
           <div className="navbar bg-base-100 shadow-sm ">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">BPL-Dream-11</a>
  </div>
  <div className="flex-none">
    <button className="flex justify-between items-center gap-2 font-bold text-xl">{coin} coins
<img src={dollar} alt="Dollar" />
    </button>
  </div>
</div>
</div>

    );
};

export default Navbar;