import React from "react";

const StudentCard = ({ student }) => {
  const total =
    Number(student.computer) +
    Number(student.english) +
    Number(student.urdu);

  const percentage = ((total / 300) * 100).toFixed(1);

  const grade =
    percentage >= 85
      ? "A+"
      : percentage >= 75
      ? "A"
      : percentage >= 65
      ? "B"
      : "C";

  const isTopper = percentage >= 85;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition border overflow-hidden">

      
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-5">
        <div className="flex items-center gap-4">

          <div className="h-12 w-12 bg-white text-indigo-600 rounded-full flex items-center justify-center font-bold">
            {student.name.charAt(0)}
          </div>

          <div>
            <h2 className="text-lg font-bold flex gap-2">
              {student.name}

              {isTopper && (
                <span className="text-xs bg-yellow-400 text-black px-2 rounded">
                  Topper
                </span>
              )}
            </h2>

            <p className="text-xs text-blue-100">
              Computer Science Student
            </p>
          </div>

        </div>
      </div>

      <div className="p-5 space-y-2 text-gray-700">

        <div className="flex justify-between">
          <span>Computer</span>
          <span>{student.computer}</span>
        </div>

        <div className="flex justify-between">
          <span>English</span>
          <span>{student.english}</span>
        </div>

        <div className="flex justify-between">
          <span>Urdu</span>
          <span>{student.urdu}</span>
        </div>

        <hr className="my-3" />

        
        <div className="grid grid-cols-3 text-center gap-2">

          <div className="bg-blue-50 p-2 rounded">
            <p className="text-xs">Total</p>
            <h3 className="font-bold">{total}</h3>
          </div>

          <div className="bg-green-50 p-2 rounded">
            <p className="text-xs">%</p>
            <h3 className="font-bold">{percentage}%</h3>
          </div>

          <div className="bg-yellow-50 p-2 rounded">
            <p className="text-xs">Grade</p>
            <h3 className="font-bold">{grade}</h3>
          </div>

        </div>

      </div>
    </div>
  );
};

export default StudentCard;