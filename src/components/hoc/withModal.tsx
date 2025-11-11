import { useState, type FC } from "react";

export interface WithModalProps {
    onOpen: () => void,
    onClose: () => void,
    open: boolean
}

const withModal = <P extends object>(Card: FC<P & WithModalProps>) => {
    return function WithModal(props: P) {
        const [modalActive, setModalActive] = useState(false);

        const onClose = () => setModalActive(false);
        const onOpen = () => setModalActive(true);

        return <Card onClose={onClose} onOpen={onOpen} open={modalActive} {...props} />
    }
}

export default withModal;