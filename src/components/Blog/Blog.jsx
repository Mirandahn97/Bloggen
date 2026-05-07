import style from './Blog.module.scss'
import { RichText } from '@graphcms/rich-text-react-renderer';

export function Blog({ imgURL, text, header }) {



    return (
        <div id={header}>
            <h1 className={style.overskrift}>{header}</h1>
            <RichText className={style.text} content={text} />
            <img className={style.pic} src={imgURL} alt="" />
            <div className={style.aStyle}>
            <a href="#">Tilbage til toppen</a>
            </div>
        </div>
    )
}




