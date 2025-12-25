import React from 'react';

const NotFoundPage = () => {
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      textAlign: 'center',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      backgroundColor: '#f9f9f9',
      color: '#333',
      direction: 'rtl',
      padding: '20px',
    },
    errorCode: {
      fontSize: '120px',
      fontWeight: 'bold',
      margin: '0',
      color: '#ff6b6b',
    },
    title: {
      fontSize: '24px',
      marginBottom: '20px',
    },
    list: {
      listStyleType: 'none',
      padding: '0',
      lineHeight: '1.8',
    },
    button: {
      marginTop: '30px',
      padding: '10px 25px',
      fontSize: '16px',
      backgroundColor: '#4dabf7',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      transition: 'background-color 0.3s',
    }
  };

  return (
    <div >
      <h1 style={styles.errorCode}>404</h1>
      <h2 style={styles.title}>אופס, מישהו כיבה את האור? 💡</h2>
      
      <p>נראה שהגעת למקום שבו אפילו הגוגל-מפס של האינטרנט מרים ידיים.</p>
      
      <div style={{ textAlign: 'right', maxWidth: '400px' }}>
        <strong>מה יכול להיות שקרה כאן?</strong>
        <ul style={styles.list}>
          <li>🏖️ הקישור החליט לצאת לחופשה ללא הגבלת זמן.</li>
          <li>⌨️ הקלדת מהר מדי והאותיות התבלבלו בדרך.</li>
          <li>🧦 הדף הזה פשוט לא קיים, בדיוק כמו גרביים שיוצאים מהכביסה.</li>
        </ul>
      </div>

      <button 
        style={styles.button} 
        onClick={() => window.location.href = '/'}
      
       
      >
        קחו אותי הביתה 🏠
      </button>
    </div>
  );
};

export default NotFoundPage;