import { gql } from "graphql-request"

export const blogQuery = gql`
query MyQuery {
  bloggens(where: {}, stage: PUBLISHED) {
    overskrift
    richText {
      html
    }
    billeder {
      url
    }
  }
}`