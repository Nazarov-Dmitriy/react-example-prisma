import { ErrorPageComponent } from '../../component/ErrorPageComponent'

export const NotFoundPage = ({
    title = '404',
    message = 'Страница не найдена',
}: {
    title?: string
    message?: string
}) => <ErrorPageComponent title={title} message={message} />
