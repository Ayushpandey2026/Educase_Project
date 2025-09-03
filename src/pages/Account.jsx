export default function Account() {
  return (
    <div className="p-6">
      <h1 className="text-lg font-bold mb-6">Account Settings</h1>
      <div className="flex items-center gap-4 mb-4">
        <img
          src="https://www.bing.com/th/id/OIP.cy_GLk_Q5qWyGVx45dTQFQHaE8?w=218&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2"
          alt="profile"
          className="w-12 h-12 rounded-full"
        />
        <div>
          <h2 className="font-semibold">Marry Doe</h2>
          <p className="text-gray-500 text-sm">marry@gmail.com</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam
        nonummy euismod tincidunt ut laoreet dolore magna aliquam erat.
      </p>
    </div>
  );
}
