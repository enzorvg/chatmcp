export function ErrorDialogView(props: {title: string , errordetail: string}):JSX.Element {
     return (
        <dialog open>
            <article>
                <h2>{props.title}</h2>
                <p>{props.errordetail}</p>
                <footer>
                <button class="secondary">
                    Cancel
                </button>
                </footer>
            </article>
        </dialog>);
    
}



