import React from 'react';

type Props = {
	html: string;
};

export default function Content({ html }: Props) {
	return <div id="content" dangerouslySetInnerHTML={{ __html: html }} />;
}