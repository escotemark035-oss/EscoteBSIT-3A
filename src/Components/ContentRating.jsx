import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      handleLike: () => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1
        }));
        
    },


      handleDislike: () => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1
      }));
    }
  }
  };
  render() {
    return (
     <>
      <div className="content-rating"></div>
      <p>
        Interstellar is a 2014 epic science-fiction film directed by Christopher Nolan, who co-wrote the screenplay with his brother Jonathan Nolan. It features an ensemble cast led by Matthew McConaughey, Anne Hathaway, Jessica Chastain, Bill Irwin, Ellen Burstyn, and Michael Caine. Set in a dystopian future where Earth is suffering from catastrophic blight and famine, the film follows a group of astronauts who travel through a wormhole near Saturn in search of a new home for mankind.
      </p>
      <div className="rating-buttons">
        <button className='like-button' onClick={this.state.handleLike}>
            like  ({this.state.likes})
        </button>

        <button className='dislike-button' onClick={this.state.handleDislike}>
            dislike ({this.state.dislikes})  
        </button>
    </div>
     </>
    );
  }
}

export default ContentRating;