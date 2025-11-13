import React from 'react';

function withTimestamp(WrappedComponent) {
  return function EnhancedWithTimestamp(props) {
    const timestamp = new Date().toLocaleString();
    return (
      <div>
        <p style={{ color: 'gray', fontSize: '0.8em' }}>
          Rendu à : {timestamp}
        </p>
        <WrappedComponent {...props} />
      </div>
    );
  };
}

export default withTimestamp;
