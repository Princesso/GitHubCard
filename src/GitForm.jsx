import React from 'react';
import axios from 'axios';

class GitForm extends React.Component {
  state = { userName: '', error: null };

  newDataSubmit = (event) => {
    event.preventDefault();

    const trimmed = this.state.userName.trim();
    if (!trimmed) {
      return;
    }

    this.setState({ error: null });

    axios
      .get(`https://api.github.com/users/${encodeURIComponent(trimmed)}`)
      .then((response) => {
        this.props.onSubmit(response.data);
        this.setState({ userName: '' });
      })
      .catch(() => {
        this.setState({ error: `Could not load GitHub user "${trimmed}".` });
      });
  };

  render() {
    return (
      <form onSubmit={this.newDataSubmit}>
        <input
          type="text"
          value={this.state.userName}
          onChange={(event) => this.setState({ userName: event.target.value })}
          placeholder="GitHub userName"
          required
          style={{ margin: '2em', border: '2px solid black' }}
        />
        <button type="submit">Add</button>
        {this.state.error && (
          <div role="alert" style={{ color: 'red', marginLeft: '2em' }}>
            {this.state.error}
          </div>
        )}
      </form>
    );
  }
}

export default GitForm;
