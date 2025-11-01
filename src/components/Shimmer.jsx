const Shimmer = ()=>{
    return (
  <div className="flex flex-wrap gap-8 justify-center m-8 p-4">
    {Array.from({ length: 10 }).map((_, i) => (
      <div key={i} className="w-52 flex flex-col gap-4 p-4 bg-white rounded-xl shadow-md">
        <div className="skeleton h-32 w-full rounded-lg"></div>
        <div className="skeleton h-4 w-28 rounded-md"></div>
        <div className="skeleton h-4 w-full rounded-md"></div>
        <div className="skeleton h-4 w-full rounded-md"></div>
      </div>
    ))}
  </div>
);
}
export default Shimmer;