import style from './Blog.module.scss'

export function Blog({imgURL, text, header}) {


    return (
        <div>
            <h1 className={style.overskrift}>{header}</h1>
            <div className={style.text} dangerouslySetInnerHTML={{ __html: text }}></div>
            <img className={style.pic} src={imgURL} alt="" />

        </div>
    )
}