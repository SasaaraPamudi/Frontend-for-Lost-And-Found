type ItemProps = {
    name: string;
    description: string;
    location_found: string;
    status: string;
    image_url?: string;
};

export default function UserItemCard({ name, description, location_found, status, image_url }: ItemProps) {
    return (
        <div className="border p-4 rounded-lg shadow-md">
            {image_url && <img src={image_url} alt={name} className="h-32 w-full object-cover rounded" />}
            <h2 className="font-bold mt-2">{name}</h2>
            <p>{description}</p>
            <p className="text-sm text-gray-600">Found at: {location_found}</p>
            <span className={`px-2 py-1 rounded text-white ${status === "claimed" ? "bg-green-500" : "bg-yellow-500"}`}>
        {status}
      </span>
        </div>
    );
}
