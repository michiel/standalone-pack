#!/bin/bash

STAMP=`date +%F-%H%M`
TEMPDIR=`mktemp -d`
CURRDIR=`pwd`
OUTDIR=$CURRDIR/out
PROJECT=graph-viewer
PROJECT_DIR=$TEMPDIR/$PROJECT

mkdir $OUTDIR
cp -r target $PROJECT_DIR
cp dist/main.js $PROJECT_DIR
cd $TEMPDIR
for file in `ls $PROJECT/*html`;
do
  echo $file
  gsed -i 's/..\/dist\///' $file
done
zip -r $OUTDIR/$PROJECT-$STAMP.zip $PROJECT
cd $CURRDIR





