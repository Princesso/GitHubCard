import React from 'react';
import './gitCard.css';

const GitCard = (props) => {
  return (
    <div style={{ margin: '2em', border: '2px solid black' }}>
      <img
        width="75"
        src={props.avatar_url}
        alt={props.name || props.login || 'GitHub user avatar'}
      />
      <div style={{ display: 'inline-block', marginLeft: '10px' }}>
        <div style={{ fontSize: '2em', fontWeight: 'bold' }}>
          {props.name || props.login}
        </div>
        <div>{props.company}</div>
      </div>
    </div>
  );
};

const GitCardList = (props) => {
  return (
    <div>
      {props.cards.map((card, index) => (
        <GitCard key={card.id || card.login || card.name || index} {...card} />
      ))}
    </div>
  );
};

export default GitCardList;
