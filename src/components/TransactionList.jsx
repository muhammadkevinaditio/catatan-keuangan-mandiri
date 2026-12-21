// src/components/TransactionList.jsx
import { useState } from "react";

const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

function TransactionList({ transactions, onDeleteTransaction }) {
  const [filterType, setFilterType] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim().toLowerCase();

  const filtered = transactions.filter((tx) => {
    const cocokTipe =
      filterType === "Pemasukan"
        ? tx.type === "Pemasukan"
        : filterType === "Pengeluaran"
          ? tx.type === "Pengeluaran"
          : true;

    const cocokCari =
      query === "" ||
      tx.title.toLowerCase().includes(query) ||
      tx.category.toLowerCase().includes(query);

    return cocokTipe && cocokCari;
  });

  return (
    <div>
      <div className="baris" style={{ marginBottom: "12px" }}>
        <input
          className="input"
          type="text"
          placeholder="Cari keterangan atau kategori transaksi..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div
        className="baris"
        style={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <div className="baris">
          {["Semua", "Pemasukan", "Pengeluaran"].map((tipe) => (
            <button
              key={tipe}
              type="button"
              className={`tombol tombol-filter ${filterType === tipe ? "aktif" : ""}`}
              onClick={() => setFilterType(tipe)}
            >
              {tipe}
            </button>
          ))}
        </div>
        <span style={{ fontSize: "13px", color: "#4b5563" }}>
          Menampilkan {filtered.length} dari {transactions.length} transaksi
        </span>
      </div>

      {filtered.length === 0 ? (
        <p className="kosong">
          Tidak ada transaksi yang cocok dengan filter atau pencarian.
        </p>
      ) : (
        <ul className="daftar-transaksi">
          {filtered.map((tx) => (
            <li key={tx.id} className="item-transaksi">
              <div>
                <strong>{tx.title}</strong>
                <div style={{ fontSize: "12px", color: "#6b7280" }}>
                  {tx.category} • {tx.createdAt}
                </div>
              </div>
              <div className="baris" style={{ alignItems: "center" }}>
                <span className={`badge-tipe badge-${tx.type}`}>{tx.type}</span>
                <strong>
                  {tx.type === "Pemasukan" ? "+" : "-"}
                  {formatRupiah(tx.amount)}
                </strong>
                <button
                  type="button"
                  className="tombol tombol-hapus"
                  onClick={() => onDeleteTransaction(tx.id)}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;
