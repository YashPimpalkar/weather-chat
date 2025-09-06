// WeatherCard.jsx
export function WeatherCard({ data }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-sm text-center">
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {data.location}
      </h2>
      <p className="text-gray-600">{data.conditions}</p>
      <p className="text-4xl font-semibold text-blue-600 mt-2">
        {data.temperature}°C
      </p>
      <p className="text-sm text-gray-500">Feels like {data.feelsLike}°C</p>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="font-semibold">Humidity</p>
          <p>{data.humidity}%</p>
        </div>
        <div className="bg-gray-50 p-2 rounded-lg">
          <p className="font-semibold">Wind</p>
          <p>{data.windSpeed} km/h</p>
          <p className="text-xs text-gray-500">Gusts {data.windGust} km/h</p>
        </div>
      </div>
    </div>
  );
}