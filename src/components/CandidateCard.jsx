const CandidateCard = (props) => {
  return (
    <div
      className="grid grid-cols-[1fr_1fr_1fr_1fr] 
                items-center gap-4 px-2 py-4 
                 text-gray-500 text-xs 
                font-semibold uppercase"
    >
      <h1>{props.candidate}</h1>
      <h1>{props.appliedFor}</h1>
      <h1>{props.appliedOn}</h1>
      <h1>{props.status}</h1>
    </div>
  );
};

export default CandidateCard;
