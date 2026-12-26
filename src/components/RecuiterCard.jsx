
const RecuiterCard = (props) => {
  return (
    <div  className="bg-white h-50 w-50 mx-10 mt-6 rounded-2xl">
        <h1 className="mt-3 bg-gray-300 place-self-start mx-5 text-2xl px-2  rounded-xl"><i className={props.icon}></i></h1>
       <h1 className="mt-4  ml-4 text-3xl font-medium">{props.value}</h1>
       <h1 className="mt-3 ml-4 text-xl font-medium">{props.title}</h1>
       <h1 className="mt-3 ml-4 text-[14px] font-medium text-gray-600">{props.description}</h1>
    </div>
  )
}

export default RecuiterCard
