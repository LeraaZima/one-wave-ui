import { forwardRef, useState } from 'react'
import type { MovieCardProps } from './MovieCard.types'
import styles from './MovieCard.module.css'

export const MovieCard = forwardRef<HTMLButtonElement, MovieCardProps>(function MovieCard(
  { title, poster, year, genres = [], rating, description, isSelected = false, isLiked = false, loading = false, variant = 'default', onSelect, onLike, onDetails, className, ...props },
  ref,
) {
  const [posterFailed, setPosterFailed] = useState(false)
  const classes = [styles.card, styles[variant], isSelected ? styles.selected : '', loading ? styles.loading : '', className ?? ''].filter(Boolean).join(' ')
  return (
    <article className={classes}>
      <button {...props} ref={ref} type="button" className={styles.main} onClick={onSelect} disabled={loading || props.disabled} aria-busy={loading || undefined} aria-pressed={isSelected} aria-label={`Выбрать фильм «${title}»`}>
        <span className={styles.posterWrap}>{posterFailed ? <span className={styles.posterFallback} role="img" aria-label={`Постер фильма «${title}» недоступен`}>♪</span> : <img className={styles.poster} src={poster} alt={`Постер фильма «${title}»`} loading="lazy" onError={() => setPosterFailed(true)} />}</span>
        <span className={styles.body}>
          <span className={styles.heading}><span className={styles.title}>{title}</span>{rating !== undefined && <span className={styles.rating} aria-label={`Рейтинг ${rating}`}>★ {rating}</span>}</span>
          {(year || genres.length > 0) && <span className={styles.meta}>{year}{year && genres.length > 0 && ' · '}{genres.join(' · ')}</span>}
          {description && <span className={styles.description}>{description}</span>}
        </span>
      </button>
      <span className={styles.actions}>
        {onLike && <button className={`${styles.action} ${isLiked ? styles.liked : ''}`} type="button" onClick={onLike} aria-pressed={isLiked} aria-label={isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}>{isLiked ? '♥' : '♡'}</button>}
        {onDetails && <button className={styles.details} type="button" onClick={onDetails}>Подробнее</button>}
      </span>
    </article>
  )
})
