import React from "react";

const FormActions = ({ isSubmitting, onCancel }) => {
  return (
    <div className="flex flex-col-reverse sm:flex-row gap-3 pt-6 border-t border-gray-200">
      <button
        type="button"
        onClick={onCancel}
        className="w-full sm:w-auto px-6 py-2.5 border border-gray-700 text-gray-700 font-medium rounded-md hover:bg-gray-50 transition-colors text-sm"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:flex-1 sm:w-auto px-6 py-2.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors text-sm"
      >
        {isSubmitting ? "Creating Event..." : "Create Event"}
      </button>
    </div>
  );
};

export default FormActions;
