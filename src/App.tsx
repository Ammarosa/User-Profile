

function App() {

  return (
    <div className="flex justify-center items-center h-screen w-screen">
      <div className='flex flex-col w-lg'>
        <div className='flex bg-sky-500 justify-between rounded-r-full'>
          <div className="text-white text-xl p-4">
            <p className="text-4xl">Auzzie Reid </p>
            <p className="my-2">Hive Architect</p>
            <p>buzzingwithauzzie@gmail.com</p>
            <p>+1(246)-299-2899</p>
          </div>
          {/* col 1 */}
          <div className='w-48 '>
            <img className="rounded-full " src="fb2333f16a5bd990c0d0f224237a6751.jpg" alt="" />
          </div>
          {/* col 2 */}
        </div>
        {/* row 1 */}
        <div className='bg-rose-500 mt-8 flex justify-around p-2 rounded-lg'>
          <i className="fa-brands fa-facebook text-4xl"></i>
          <i className="fa-brands fa-instagram text-4xl"></i>   
          <i className="fa-brands fa-whatsapp text-4xl"></i> 
          <i className="fa-brands fa-x-twitter text-4xl"></i>                            
          <i className="fa-brands fa-discord text-4xl"></i>   
        </div>
        {/* row 2 */}
      </div>
    </div>
  )
}

export default App
