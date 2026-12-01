import { getAllTransactions } from "@/lib/actions/payment"

type Transaction = {
    _id: string
    vendorId: string
    plan: string
    amount: number
    currency: string
    stripeSessionId: string
    stripeSubscriptionId: string | null
    status: string
    createdAt: string
}

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    })

export default async function AdminTransactionsPage() {
    const transactions: Transaction[] = await getAllTransactions()

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-2xl font-semibold">Transactions</h1>
                <p className="text-muted-foreground">All premium payments from vendors.</p>
            </div>

            {transactions.length === 0 ? (
                <p className="text-muted-foreground">No transactions yet.</p>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-border bg-card">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted text-foreground">
                            <tr>
                                <th className="px-4 py-3">Vendor ID</th>
                                <th className="px-4 py-3">Plan</th>
                                <th className="px-4 py-3">Amount</th>
                                <th className="px-4 py-3">Currency</th>
                                <th className="px-4 py-3">Session ID</th>
                                <th className="px-4 py-3">Subscription ID</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map((t) => (
                                <tr key={t._id} className="border-t border-border">
                                    <td className="px-4 py-3">{t.vendorId}</td>
                                    <td className="px-4 py-3 capitalize">{t.plan}</td>
                                    <td className="px-4 py-3">{t.amount}</td>
                                    <td className="px-4 py-3 uppercase">{t.currency}</td>
                                    <td
                                        className="max-w-[180px] truncate px-4 py-3"
                                        title={t.stripeSessionId}
                                    >
                                        {t.stripeSessionId}
                                    </td>
                                    <td className="px-4 py-3">{t.stripeSubscriptionId ?? "—"}</td>
                                    <td className="px-4 py-3 capitalize">{t.status}</td>
                                    <td className="whitespace-nowrap px-4 py-3">
                                        {formatDate(t.createdAt)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
