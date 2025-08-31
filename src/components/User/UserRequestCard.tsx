type RequestProps = {
    request_description: string;
    request_date: string;
    status: string;
    admin_notes?: string;
};

export default function UserRequestCard({ request_description, request_date, status, admin_notes }: RequestProps) {
    return (
        <div className="border p-4 rounded-lg shadow-md">
            <h2 className="font-bold">Request</h2>
            <p>{request_description}</p>
            <p className="text-sm text-gray-600">Date: {request_date}</p>
            <span className={`px-2 py-1 rounded text-white ${status === "approved" ? "bg-green-500" : "bg-yellow-500"}`}>
        {status}
      </span>
            {admin_notes && <p className="text-sm mt-2">Admin: {admin_notes}</p>}
        </div>
    );
}
