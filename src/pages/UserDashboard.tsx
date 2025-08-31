import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";
import { getUserItems, getUserRequests } from "../api";
import ItemCard from "../components/User/UserItemCard";
import RequestCard from "../components/User/UserRequestCard";

export default function Dashboard() {
    const { user } = useUser();
    const [items, setItems] = useState<any[]>([]);
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            setLoading(true);

            Promise.all([getUserItems(user.id), getUserRequests(user.id)])
                .then(([itemsRes, reqsRes]) => {
                    setItems(itemsRes.data);
                    setRequests(reqsRes.data);
                })
                .catch((err) => console.error("Error fetching dashboard data:", err))
                .finally(() => setLoading(false));
        }
    }, [user]);

    if (!user) return <p className="p-6 text-lg text-center">⚠️ Please log in</p>;

    return (
        <div className="p-6 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Welcome back, <span className="text-indigo-600">{user.name}</span> 👋
                </h1>
                <p className="text-gray-600 mt-2">Here’s an overview of your activity</p>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-40">
                    <p className="text-gray-500 animate-pulse">Loading dashboard...</p>
                </div>
            ) : (
                <div className="space-y-10">
                    {/* My Items Section */}
                    <section>
                        <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                            📦 My Items
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {items.length > 0 ? (
                                items.map((item: any) => (
                                    <div
                                        key={item.id || item.item_id}
                                        className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4"
                                    >
                                        <ItemCard {...item} />
                                    </div>
                                ))
                            ) : (
                                <p className="col-span-full text-gray-500 text-center">
                                    No items found.
                                </p>
                            )}
                        </div>
                    </section>

                    {/* My Requests Section */}
                    <section>
                        <h2 className="text-2xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                            📑 My Requests
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {requests.length > 0 ? (
                                requests.map((req: any) => (
                                    <div
                                        key={req.request_id || req.id}
                                        className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4"
                                    >
                                        <RequestCard {...req} />
                                    </div>
                                ))
                            ) : (
                                <p className="col-span-full text-gray-500 text-center">
                                    No requests found.
                                </p>
                            )}
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
