import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleIsLiked, deleteComment} = props
  const {
    userId,
    initial,
    userName,
    userComment,
    isLiked,
    bgColor,
    commentedTime,
  } = commentDetails

  const onClickDeleteComment = () => {
    deleteComment(userId)
  }

  const onClickLikeComment = () => {
    toggleIsLiked(userId)
  }

  const iconLikedClassname = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const textLiked = isLiked ? 'liked-text' : ''

  return (
    <li className="user-container">
      <div className="user-details-container">
        <p className={`initial ${bgColor}`}>{initial}</p>
        <p className="user-name">{userName}</p>
        <p className="commented-time">{commentedTime}</p>
      </div>
      <p className="user-comment">{userComment}</p>
      <div className="like-delete-container">
        <button
          type="button"
          className="like-button"
          onClick={onClickLikeComment}
        >
          <img src={iconLikedClassname} alt="like" className="like-icon" />
        </button>
        <p className={`liked ${textLiked}`}>Like</p>
        <button
          type="button"
          className="delete-button"
          data-testid="delete"
          onClick={onClickDeleteComment}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="delete-icon"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem
