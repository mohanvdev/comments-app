import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {formatDistanceToNow} from 'date-fns'
import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {
    initialContainerBg: initialContainerBackgroundClassNames,
    commentsList: [],
    userName: '',
    userComment: '',
  }

  deleteComment = userId => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(
        eachComment => userId !== eachComment.userId,
      ),
    }))
  }

  toggleIsLiked = userId => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(eachComment => {
        if (userId === eachComment.userId) {
          return {...eachComment, isLiked: !eachComment.isLiked}
        }
        return eachComment
      }),
    }))
  }

  onAddComment = event => {
    event.preventDefault()
    const {initialContainerBg, userName, userComment} = this.state
    const initial = userName.slice(0, 1)
    const randomColorForInitial = Math.floor(
      Math.random() * initialContainerBg.length,
    )
    const commentTime = formatDistanceToNow(new Date())
    const newComment = {
      userId: uuidv4(),
      initial,
      userName,
      userComment,
      isLiked: false,
      bgColor: initialContainerBg[randomColorForInitial],
      commentedTime: commentTime,
    }
    this.setState(prevState => ({
      commentsList: [...prevState.commentsList, newComment],
      userName: '',
      userComment: '',
    }))
  }

  onChangeYourName = event => {
    this.setState({userName: event.target.value})
  }

  onChangeYourComment = event => {
    this.setState({userComment: event.target.value})
  }

  render() {
    const {commentsList, userName, userComment} = this.state
    const commentsCount = commentsList.length

    return (
      <div className="app-container">
        <h1 className="heading">Comments</h1>
        <div className="comments-section-container">
          <div className="image-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
              className="comments-image"
            />
          </div>
          <div className="form-section-container">
            <p className="description">Say something about 4.0 technologies</p>

            <form className="form-section" onSubmit={this.onAddComment}>
              <input
                type="text"
                value={userName}
                placeholder="Your Name"
                className="search-input"
                onChange={this.onChangeYourName}
              />

              <textarea
                value={userComment}
                placeholder="Your Comment"
                className="comments-area"
                rows="8"
                cols="40"
                onChange={this.onChangeYourComment}
              />

              <br />

              <button type="submit" className="add-comment-btn">
                Add Comment
              </button>
            </form>
          </div>
        </div>

        <div className="comments-area-container">
          <div className="comments-count-container">
            <p className="comments-count">{commentsCount}</p>
            <p className="comments-name">Comments</p>
          </div>
          <ul className="comments-container">
            {commentsList.map(eachComment => (
              <CommentItem
                key={eachComment.userId}
                commentDetails={eachComment}
                toggleIsLiked={this.toggleIsLiked}
                deleteComment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
