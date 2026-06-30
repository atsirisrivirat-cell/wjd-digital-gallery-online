import React, { useMemo, useState } from "react";
import { shopItems, shopRules } from "../data/demoData.js";
import { getAvailablePoints, getEngagementPoints, isPurchased } from "../systems/localShopStore.js";

export default function ShopPage({
  onNavigate,
  currentUser,
  engagements,
  missionState,
  shopState,
  shopItemsForSale = shopItems,
  onBuyItem,
}) {
  const [category, setCategory] = useState("ทั้งหมด");
  const [message, setMessage] = useState("");

  const engagementPoints = getEngagementPoints(engagements);
  const availablePoints = getAvailablePoints({
    engagements,
    missionState,
    shopState,
    starterPoints: shopRules.starterPoints,
  });

  const categories = useMemo(() => {
    return ["ทั้งหมด", ...new Set(shopItemsForSale.map((item) => item.category))];
  }, [shopItemsForSale]);

  const visibleItems = useMemo(() => {
    if (category === "ทั้งหมด") return shopItemsForSale;
    return shopItemsForSale.filter((item) => item.category === category);
  }, [category, shopItemsForSale]);

  const myRoomStudentId = currentUser?.role === "teacher" ? "s1" : currentUser?.studentId ?? "s1";

  function handleBuy(item) {
    const result = onBuyItem(item);
    setMessage(result.message);
  }

  return (
    <main className="page shop-page-v236">
      <div className="breadcrumb-v202 shop-breadcrumb-v236">
        <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
        <span>›</span>
        <strong>ร้านครูทิว</strong>
      </div>

      <section className="shop-hero-v236 panel">
        <img src="/assets/shop/kru-tiw-shop-hero.png" alt="ภาพส่วนหัวร้านครูทิว" />
        <div className="shop-hero-points-overlay-v237" aria-label="แต้มศิลป์คงเหลือ">
          <span className="hero-coin-v237">🪙</span>
          <div>
            <small>แต้มศิลป์คงเหลือ</small>
            <strong>{availablePoints}</strong>
            <em>แต้ม</em>
          </div>
        </div>
      </section>

      <section className="shop-toolbar-v236 panel">
        <div>
          <span className="kicker">ART COIN SHOP</span>
          <h1>ร้านครูทิว</h1>
          <p>
            แลกของตกแต่งห้องสไตล์ Pixel Art สำหรับห้องศิลปินของนักเรียน
            เวอร์ชันนี้เริ่มต้นด้วยสินค้าตัวอย่าง 39 ชิ้น
          </p>
          <div className="shop-summary-chips-v236">
            <span>สินค้า {shopItemsForSale.length} ชิ้น</span>
            <span>แลกแล้ว {shopState.purchased.length} ชิ้น</span>
            <span>แต้มจากกิจกรรม {engagementPoints}</span>
            <span>แต้มภารกิจ {missionState?.points ?? 0}</span>
          </div>
        </div>
      </section>

      <div className="shop-layout-v236">
        <section className="panel shop-catalog-v236">
          <div className="panel-title-row-v201">
            <div>
              <span className="kicker">SHOP MENU</span>
              <h2>รายการในร้านครูทิว</h2>
            </div>
            <button className="mini-btn-v201" onClick={() => onNavigate({ page: "artist", studentId: myRoomStudentId })}>
              ดูห้องของฉัน
            </button>
          </div>

          <div className="shop-note-v236">
            <span>ℹ️</span>
            <p>{shopRules.note}</p>
          </div>

          <div className="shop-filter-v236">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "selected" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {message && <div className="shop-message-v236">{message}</div>}

          <div className="shop-grid-v236">
            {visibleItems.map((item) => {
              const purchased = isPurchased(shopState, item.id);
              const locked = availablePoints < item.price && !purchased;

              return (
                <article key={item.id} className={purchased ? "shop-item-v236 purchased" : "shop-item-v236"}>
                  <div className="shop-item-art-v236">
                    {item.image ? (
                      <img src={item.image} alt={item.name} loading="lazy" />
                    ) : (
                      <span>{item.emoji ?? "🎁"}</span>
                    )}
                  </div>

                  <div className="shop-item-body-v236">
                    <span className="shop-tag-v236">{item.category}</span>
                    <strong>{item.name}</strong>
                    <p>{item.description}</p>
                  </div>

                  <div className="shop-item-footer-v236">
                    <div className="shop-price-v236">🪙 {item.price} แต้ม</div>
                    <button disabled={purchased || locked} onClick={() => handleBuy(item)}>
                      {purchased ? "แลกแล้ว" : locked ? "แต้มไม่พอ" : "แลกไอเทม"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="shop-side-v236">
          <section className="panel">
            <span className="kicker">MY ITEMS</span>
            <h2>ไอเทมที่แลกแล้ว</h2>
            {shopState.purchased.length ? (
              <div className="my-items-v236">
                {shopItemsForSale
                  .filter((item) => shopState.purchased.includes(item.id))
                  .map((item) => (
                    <article key={item.id}>
                      <div className="mini-art-v236">
                        {item.image ? <img src={item.image} alt={item.name} /> : <span>{item.emoji ?? "🎁"}</span>}
                      </div>
                      <div>
                        <strong>{item.name}</strong>
                        <small>{item.category}</small>
                      </div>
                    </article>
                  ))}
              </div>
            ) : (
              <div className="empty-shop-v236">
                <span>🛒</span>
                <strong>ยังไม่มีไอเทม</strong>
                <small>สะสมแต้มแล้วมาแลกของตกแต่งห้อง</small>
              </div>
            )}
          </section>

          <section className="panel">
            <span className="kicker">HISTORY</span>
            <h2>ประวัติการแลก</h2>
            {shopState.history.length ? (
              <div className="shop-history-v236">
                {shopState.history.slice(0, 8).map((item) => {
                  const detail = shopItemsForSale.find((shopItem) => shopItem.id === item.itemId);
                  return (
                    <article key={item.id}>
                      <div className="mini-art-v236">
                        {detail?.image ? <img src={detail.image} alt={item.name} /> : <span>{item.emoji ?? "🎁"}</span>}
                      </div>
                      <div>
                        <strong>{item.name}</strong>
                        <small>ใช้ {item.price} แต้ม</small>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="small-note-v204">ยังไม่มีประวัติการแลกไอเทม</p>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
}
