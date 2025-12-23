const Card = (props) => {
    console.log(props.user.imgurl);
    
  return (
    <div className='card h-[45vh] w-[17vw] bg-cover  rounded-xl flex items-end overflow-hidden' style={{ backgroundImage: `url(${props.user.imgurl})` }}>
      <div className="detail p-4 bg-linear-to-t from-zinc-950 to-transparent w-full h-[42%] text-white flex flex-col justify-between">
        <div className="first">
            <h1 className="text-xl font-semibold mb-2">{props.user.name}</h1>
            <p className="text-xs">{props.user.description}</p>
        </div>
        <div className="second flex justify-between items-center px-2">
            <div className="like text-md"><i className="ri-heart-2-line"></i>{props.user.likeCount}</div>
            <div className="comments text-md"><i className="ri-chat-3-line"></i>{props.user.commentCounts}</div>
            <div className="button px-2 py-1 bg-zinc-700 rounded-lg cursor-pointer">Follow</div>
        </div>
      </div>
    </div>
  );
};

export default Card;
