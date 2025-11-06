import { BaseView } from "../base";
import { ErrorDialogView } from "./error-dialog";

export function ErrorPageView(props: {title: string , errordetail: string}):JSX.Element {
    return (<BaseView title={props.title}>
        
            <ErrorDialogView title={props.title} errordetail={props.errordetail}></ErrorDialogView>
      
    </BaseView>);
}
