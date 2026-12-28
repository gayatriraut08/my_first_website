function Notifications({ notification }) {
  return (
    <section className="page-section">

      <div className="section-heading">
        <span>UPDATES</span>

        <h1>🔔 Notifications</h1>

        <p>
          Stay updated with your SkillSwap activity.
        </p>
      </div>

      {notification ? (
        <div className="notification-page-card">

          <div className="notification-page-icon">
            🔔
          </div>

          <div>
            <h3>Latest Update</h3>

            <p>{notification}</p>

            <small>
              Your latest SkillSwap activity
            </small>
          </div>

        </div>
      ) : (
        <div className="empty-state">

          <h2>🔔 No New Notifications</h2>

          <p>
            Send or manage an exchange request to
            see updates here.
          </p>

        </div>
      )}

    </section>
  );
}

export default Notifications;