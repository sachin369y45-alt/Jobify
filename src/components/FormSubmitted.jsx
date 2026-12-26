
const FormSubmitted = (props) => {
  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center">

      <div className="bg-white rounded-2xl p-8 shadow-xl w-96 text-center">

        <h1 className="text-2xl font-bold text-green-600">
          Job Posted Successfully!
        </h1>

        <p className="text-gray-500 mt-3">
          Your job listing has been published successfully.
        </p>

        <button
          onClick={() => props.setSuccess(false)}
          className="mt-6 bg-green-600 text-white px-8 py-2 rounded-lg cursor-pointer"
        >
          Done
        </button>

      </div>
    </div>

  )
}

export default FormSubmitted
