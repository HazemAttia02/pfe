import React from 'react'
import { Helmet } from 'react-helmet'

const MetaData = ({ title }) => {
    return (
        <Helmet>
            <title>{`${title} - office city scolaris`}</title>
        </Helmet>
    )
}

export default MetaData
